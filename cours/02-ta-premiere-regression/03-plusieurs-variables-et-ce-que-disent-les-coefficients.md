# Plusieurs variables, et ce que disent les coefficients

## De la droite au plan

Avec plusieurs variables, la formule s'allonge mais ne change pas : chaque variable a son coefficient, et on ajoute une constante.

```python
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression

alea = np.random.default_rng(2)
n = 400
X = pd.DataFrame({
    'surface': alea.uniform(20, 120, n).round(),
    'balcon': alea.integers(0, 2, n),
    'etage': alea.integers(0, 8, n),
})
y = 3000 * X['surface'] + 8000 * X['balcon'] + 1500 * X['etage'] + 20000 + alea.normal(0, 15000, n)

modele = LinearRegression().fit(X, y)
print(pd.Series(modele.coef_, index=X.columns).round())
print('constante', round(modele.intercept_))
```

```text
surface    3033.0
balcon     8381.0
etage      1806.0
dtype: float64
constante 15760
```

Ces logements sont inventés avec les coefficients 3000, 8000 et 1500. Le modèle ne les connaît pas, et il les retrouve à peu près.

## Lire un coefficient

« 3000 pour la surface » se lit ainsi : **toutes les autres variables restant égales**, un mètre carré de plus ajoute 3000 € à la prédiction. La fin de la phrase compte autant que le début.

## Comparer des coefficients

Le balcon a un coefficient plus grand que la surface. Est-il plus important ? Non : un balcon vaut 0 ou 1, alors que la surface va de 20 à 120. Pour comparer, on ramène chaque variable à la même échelle.

```python
from sklearn.preprocessing import StandardScaler

X_norm = StandardScaler().fit_transform(X)
m = LinearRegression().fit(X_norm, y)
print(pd.Series(m.coef_, index=X.columns).round())
```

```text
surface    87729.0
balcon      4190.0
etage       4044.0
dtype: float64
```

Chaque coefficient dit maintenant l'effet d'un écart type de la variable. La surface domine largement.

## Quand deux variables disent la même chose

Ajoutons la surface en pieds carrés, avec une petite erreur de mesure :

```python
X2 = X.copy()
X2['surface_pieds'] = X['surface'] * 10.76 + alea.normal(0, 3, n)

m2 = LinearRegression().fit(X2, y)
print(pd.Series(m2.coef_, index=X2.columns).round())
print('R² avant', round(modele.score(X, y), 4), 'après', round(m2.score(X2, y), 4))
```

```text
surface          5985.0
balcon           8310.0
etage            1855.0
surface_pieds    -274.0
dtype: float64
R² avant 0.9714 après 0.9715
```

Le R² ne bouge presque pas, mais le coefficient de la surface a changé. Le modèle partage l'effet entre deux colonnes jumelles, de façon instable. Les prédictions restent bonnes. L'interprétation, non.

## Un coefficient n'est pas une cause

Si les logements avec balcon sont aussi les plus récents, et que l'année de construction n'est pas dans le tableau, le coefficient du balcon absorbe une part de l'effet de l'année. Ajouter un balcon à un vieil immeuble n'ajouterait pas ce montant.

## À toi

Retire la colonne `surface` de `X` et réentraîne. Que devient le R² ? Le coefficient de l'étage reste-t-il proche de 1500 ?
