# Détecter des anomalies

## Chercher ce qui ne ressemble pas au reste

Une carte bancaire utilisée dans deux pays le même jour, une machine qui chauffe, une faute de frappe dans un montant. Les anomalies sont rares, variées et rarement étiquetées. Plutôt que d'apprendre à les reconnaître, on apprend ce qui est **normal**.

## Une seule variable

```python
import numpy as np

valeurs = np.array([50, 52, 49, 51, 48, 50, 53, 47, 51, 300])

z = (valeurs - valeurs.mean()) / valeurs.std()
print('écarts types :', z.round(1))

mediane = np.median(valeurs)
mad = np.median(np.abs(valeurs - mediane))
print('écart robuste :', (np.abs(valeurs - mediane) / (1.48 * mad)).round(1))
```

```text
écarts types : [-0.3 -0.3 -0.3 -0.3 -0.4 -0.3 -0.3 -0.4 -0.3  3. ]
écart robuste : [  0.2   0.7   0.7   0.2   1.1   0.2   1.1   1.6   0.2 112.4]
```

La valeur 300 gonfle la moyenne et l'écart type, si bien qu'elle ne dépasse pas la limite habituelle de 3. La version robuste utilise la médiane, et l'anomalie saute aux yeux.

## Plusieurs variables

Une ligne peut être normale sur chaque colonne et bizarre dans l'ensemble. Exemple : une grande consommation avec un petit débit.

```python
alea = np.random.default_rng(17)
debit = alea.normal(50, 10, 500)
puissance = 2 * debit + alea.normal(0, 4, 500)
X = np.column_stack([debit, puissance])
X = np.vstack([X, [[65, 90], [35, 110], [50, 160]]])
print('les trois dernières lignes sont suspectes')
print(X[-3:])
```

```text
les trois dernières lignes sont suspectes
[[ 65.  90.]
 [ 35. 110.]
 [ 50. 160.]]
```

## La forêt d'isolement

Elle découpe les données au hasard. Un point isolé se retrouve seul en peu de coupes, alors qu'un point au milieu des autres en demande beaucoup.

```python
from sklearn.ensemble import IsolationForest

foret = IsolationForest(n_estimators=300, random_state=0).fit(X)
note = foret.score_samples(X)  # plus c'est bas, plus c'est anormal
suspects = note.argsort()[:8]
print('lignes les plus anormales :', suspects)
```

```text
lignes les plus anormales : [362  73 141 502 419 326 258 276]
```

Nous avions ajouté les lignes 500, 501 et 502. Une seule figure dans la liste. La forêt a surtout retenu des points extrêmes mais réguliers, et elle a manqué deux combinaisons étranges. Aucun outil ne trouve tout.

## Utiliser ce qu'on sait

Ici, puissance et débit sont liés. Il est plus direct de prédire l'un par l'autre, puis de surveiller l'écart :

```python
from sklearn.linear_model import HuberRegressor

m = HuberRegressor().fit(X[:, [0]], X[:, 1])
reste = X[:, 1] - m.predict(X[:, [0]])
mad = np.median(np.abs(reste - np.median(reste)))
alerte = np.abs(reste) / (1.48 * mad) > 5
print('alertes aux lignes', np.where(alerte)[0])
```

```text
alertes aux lignes [500 501 502]
```

`HuberRegressor` est une régression linéaire peu sensible aux points aberrants. Cette méthode simple retrouve les trois lignes ajoutées, parce qu'elle s'appuie sur la relation entre les variables.

## Avant de supprimer une anomalie

Demande-toi ce qu'elle est :

- **Une erreur** de saisie ou de mesure : corrige-la ou retire-la.
- **Un événement rare et réel** : c'est peut-être exactement ce que tu cherches.

Chaque alerte demande du temps à quelqu'un. Règle le nombre d'alertes sur ce que l'équipe peut vérifier.

## À toi

Change la limite `5` en `3`. Combien d'alertes de plus obtiens-tu ? Lesquelles sont de vraies anomalies ?
