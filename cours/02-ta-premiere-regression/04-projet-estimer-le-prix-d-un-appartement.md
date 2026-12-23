# Projet : estimer le prix d'un appartement

## Le but

Tu vas construire un estimateur de prix de A à Z : une référence simple, un premier modèle, une amélioration, puis un regard sur les erreurs. Les données sont inventées, mais la démarche est celle d'un vrai projet.

## Les données

```python
import numpy as np
import pandas as pd

alea = np.random.default_rng(3)
n = 800
quartiers = {'Centre': 5200, 'Gare': 3900, 'Parc': 4600, 'Zone nord': 3000}

df = pd.DataFrame({
    'surface': alea.gamma(6, 11, n).clip(12, 180).round(),
    'quartier': alea.choice(list(quartiers), n),
    'etage': alea.integers(0, 9, n),
    'ascenseur': alea.integers(0, 2, n),
})
prix_m2 = df['quartier'].map(quartiers)
bonus = df['etage'] * np.where(df['ascenseur'] == 1, 60, -80)
df['prix'] = (df['surface'] * (prix_m2 + bonus) * alea.lognormal(0, 0.12, n)).round(-2)

print(df.head())
print(df['prix'].describe().round())
```

```text
   surface   quartier  etage  ascenseur      prix
0    133.0       Parc      0          0  548800.0
1     74.0     Centre      7          0  421600.0
2     51.0     Centre      8          1  295700.0
3     23.0  Zone nord      2          1   70200.0
4     42.0       Parc      2          1  217200.0
count        800.0
mean      287999.0
std       137724.0
min        31300.0
25%       194025.0
50%       264200.0
75%       359300.0
max      1252700.0
Name: prix, dtype: float64
```

Un détail compte : monter dans les étages augmente le prix **seulement s'il y a un ascenseur**.

## Étape 1 : une référence

```python
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

train, test = train_test_split(df, test_size=0.25, random_state=0)
mediane = train['prix'].median()
erreur_ref = mean_absolute_error(test['prix'], np.full(len(test), mediane))
print('Toujours répondre la médiane :', round(erreur_ref), '€ d\'erreur moyenne')
```

```text
Toujours répondre la médiane : 95584 € d'erreur moyenne
```

C'est le score à battre. Sans lui, tu ne peux pas dire si un modèle est bon.

## Étape 2 : un modèle avec la surface seule

```python
from sklearn.linear_model import LinearRegression

m1 = LinearRegression().fit(train[['surface']], train['prix'])
e1 = mean_absolute_error(test['prix'], m1.predict(test[['surface']]))
print('Surface seule :', round(e1), '€')
```

```text
Surface seule : 60554 €
```

## Étape 3 : ajouter le quartier

Un modèle linéaire ne lit pas de texte. `get_dummies` crée une colonne de 0 et de 1 par quartier.

```python
def preparer(d):
    return pd.get_dummies(d[['surface', 'quartier', 'etage', 'ascenseur']], columns=['quartier'], dtype=int)

m2 = LinearRegression().fit(preparer(train), train['prix'])
e2 = mean_absolute_error(test['prix'], m2.predict(preparer(test)))
print('Avec le quartier :', round(e2), '€')
```

```text
Avec le quartier : 36846 €
```

## Étape 4 : aider le modèle

Le quartier change le prix **au mètre carré**, pas le prix total d'un montant fixe. On le dit au modèle en multipliant.

```python
def preparer2(d):
    X = preparer(d)
    for q in quartiers:
        X['m2_' + q] = d['surface'] * (d['quartier'] == q)
    X['m2_etage_asc'] = d['surface'] * d['etage'] * d['ascenseur']
    X['m2_etage_sans'] = d['surface'] * d['etage'] * (1 - d['ascenseur'])
    return X

m3 = LinearRegression().fit(preparer2(train), train['prix'])
pred = m3.predict(preparer2(test))
e3 = mean_absolute_error(test['prix'], pred)
print('Avec les produits :', round(e3), '€')
```

```text
Avec les produits : 30634 €
```

Le modèle est toujours linéaire. Ce sont les variables qui sont devenues meilleures.

## Étape 5 : regarder les erreurs

```python
erreurs = pd.DataFrame({'quartier': test['quartier'], 'erreur': (test['prix'] - pred).abs(),
                        'grand': test['surface'] > 80})
print(erreurs.groupby('quartier')['erreur'].mean().round())
print(erreurs.groupby('grand')['erreur'].mean().round())
```

```text
quartier
Centre       32336.0
Gare         29233.0
Parc         36176.0
Zone nord    25478.0
Name: erreur, dtype: float64
grand
False    26176.0
True     41038.0
Name: erreur, dtype: float64
```

L'erreur est plus forte sur les grands logements, car le bruit y est proportionnel au prix. Une estimation honnête annonce donc une fourchette, et pas seulement un chiffre.

## Pour aller plus loin

- Exprime l'erreur en pour cent du prix plutôt qu'en euros.
- Prédis le prix au mètre carré, puis multiplie par la surface. Est-ce mieux ?
- Refais le projet avec de vraies ventes : les « demandes de valeurs foncières » sont publiques, sur [data.gouv.fr](https://www.data.gouv.fr/).
