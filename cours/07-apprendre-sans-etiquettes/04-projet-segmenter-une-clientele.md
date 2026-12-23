# Projet : segmenter une clientèle

## Le but

Une boutique veut écrire des messages différents selon les clients. Personne n'a défini les groupes : c'est à toi de les trouver, puis de les rendre utilisables.

## Des commandes aux clients

On part souvent d'une liste de commandes. Celles-ci sont inventées :

```python
import numpy as np
import pandas as pd

alea = np.random.default_rng(18)
lignes = []
profils = [(120, 12, 45, 60), (150, 2, 40, 250), (60, 5, 190, 40), (120, 1, 60, 30)]
client = 0
for nombre, commandes, panier, recent in profils:
    for _ in range(nombre):
        client += 1
        dernier = alea.exponential(recent)
        for _ in range(1 + alea.poisson(commandes - 1)):
            lignes.append((client, 365 - min(360, dernier + alea.uniform(0, 100)), alea.gamma(6, panier / 6)))
df = pd.DataFrame(lignes, columns=['client', 'jour', 'montant']).round({'jour': 0, 'montant': 2})
print(len(df), 'commandes de', df['client'].nunique(), 'clients')
```

```text
2102 commandes de 450 clients
```

## Trois nombres par client

La méthode **RFM** résume un client par sa récence, sa fréquence et son montant.

```python
rfm = df.groupby('client').agg(
    recence=('jour', lambda j: 365 - j.max()),
    frequence=('jour', 'size'),
    panier=('montant', 'mean'),
)
print(rfm.describe().loc[['min', '50%', 'max']].round(1))
```

```text
     recence  frequence  panier
min      3.0        1.0    11.8
50%     78.5        2.0    46.1
max    360.0       20.0   281.3
```

## Préparer

La fréquence et le panier sont très étalés. Un logarithme resserre les grandes valeurs, puis on normalise.

```python
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

X = StandardScaler().fit_transform(np.log1p(rfm))
for k in range(2, 8):
    m = KMeans(k, n_init=10, random_state=0).fit(X)
    print(k, 'groupes : silhouette', round(silhouette_score(X, m.labels_), 3))
```

```text
2 groupes : silhouette 0.398
3 groupes : silhouette 0.461
4 groupes : silhouette 0.414
5 groupes : silhouette 0.392
6 groupes : silhouette 0.378
7 groupes : silhouette 0.363
```

Le score préfère trois groupes, mais il ne décide pas seul. Des groupes très nets peuvent être inutiles, et des groupes un peu flous très pratiques. Essayons quatre groupes, pour voir si les portraits sont plus utiles.

## Décrire chaque groupe

```python
rfm['groupe'] = KMeans(4, n_init=10, random_state=0).fit_predict(X)
bilan = rfm.groupby('groupe').median().round(1)
bilan['clients'] = rfm['groupe'].value_counts()
bilan['part_du_chiffre'] = (rfm['frequence'] * rfm['panier']).groupby(rfm['groupe']).sum().div(df['montant'].sum()).round(2)
print(bilan)
```

```text
        recence  frequence  panier  clients  part_du_chiffre
groupe
0         239.0        2.0    39.4      117             0.07
1          70.0        1.0    50.4      154             0.07
2          50.0       12.0    43.7      119             0.43
3          51.5        5.0   188.2       60             0.43
```

Lis chaque ligne comme un portrait : « vient souvent, il y a peu de temps, petit panier ». Si tu ne sais pas résumer un groupe en une phrase, il ne servira à personne.

## Le groupe est-il stable ?

Un bon découpage ne doit pas changer du tout au tout si on retire quelques clients.

```python
from sklearn.metrics import adjusted_rand_score

scores = []
for g in range(5):
    garde = alea.random(len(X)) < 0.8
    m = KMeans(4, n_init=10, random_state=g).fit(X[garde])
    scores.append(adjusted_rand_score(rfm['groupe'], m.predict(X)))
print('accord avec le découpage initial :', np.round(scores, 2))
```

```text
accord avec le découpage initial : [0.97 0.95 0.99 0.91 0.96]
```

Le score vaut 1 quand les deux découpages sont identiques, et 0 quand ils ne se ressemblent pas plus que par hasard.

## Passer à l'action

Pour chaque groupe, écris une ligne : portrait, action, mesure du résultat. Par exemple : « gros panier, peu fréquent : proposer une livraison offerte, mesurer le nombre de commandes à 60 jours ». Deux groupes qui reçoivent la même action n'en font qu'un.

## Pour aller plus loin

- Compare 3, 4 et 5 groupes en écrivant les portraits. Lequel est le plus facile à expliquer ?
- Pour savoir si l'action marche, garde dans chaque groupe quelques clients qui ne la reçoivent pas.
