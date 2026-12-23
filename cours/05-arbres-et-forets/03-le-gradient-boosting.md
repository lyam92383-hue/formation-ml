# Le gradient boosting

## Des arbres qui se corrigent

Dans une forêt, les arbres travaillent en parallèle. En boosting, ils travaillent **à la suite** : chaque petit arbre apprend à corriger ce que les précédents ont laissé.

## Le construire à la main

Pour une régression, la recette tient en quelques lignes : partir de la moyenne, calculer ce qui reste à expliquer, entraîner un petit arbre dessus, ajouter une fraction de sa réponse, recommencer.

```python
import numpy as np
from sklearn.tree import DecisionTreeRegressor

alea = np.random.default_rng(9)
X = alea.uniform(0, 6, (300, 1))
y = np.sin(X[:, 0]) * 10 + alea.normal(0, 1, 300)

taux = 0.1
pred = np.full(300, y.mean())
arbres = []
for etape in range(101):
    if etape in (0, 1, 10, 50, 100):
        print(f'{etape:>3} arbres : erreur {np.mean((y - pred) ** 2):.2f}')
    reste = y - pred
    a = DecisionTreeRegressor(max_depth=2).fit(X, reste)
    pred += taux * a.predict(X)
    arbres.append(a)
```

```text
  0 arbres : erreur 53.09
  1 arbres : erreur 44.11
 10 arbres : erreur 10.11
 50 arbres : erreur 0.81
100 arbres : erreur 0.67
```

Le **taux d'apprentissage** joue le même rôle que le pas de la descente de gradient. Pour l'erreur au carré, le reste est justement la direction du gradient, d'où le nom de la méthode.

## Avec scikit-learn

```python
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split

X_train, X_val, y_train, y_val = train_test_split(X, y, random_state=0)
m = GradientBoostingRegressor(n_estimators=800, learning_rate=0.1, max_depth=3, random_state=0)
m.fit(X_train, y_train)

courbe = [mean_squared_error(y_val, p) for p in m.staged_predict(X_val)]
meilleur = int(np.argmin(courbe)) + 1
print('meilleur nombre d\'arbres :', meilleur, '| erreur', round(min(courbe), 2))
print('avec 800 arbres : erreur', round(courbe[-1], 2))
```

```text
meilleur nombre d'arbres : 38 | erreur 1.32
avec 800 arbres : erreur 1.59
```

Contrairement à une forêt, ajouter des arbres sans fin **fait surapprendre**.

## S'arrêter au bon moment

```python
m = GradientBoostingRegressor(n_estimators=800, learning_rate=0.1, max_depth=3, random_state=0,
                              validation_fraction=0.2, n_iter_no_change=20)
m.fit(X_train, y_train)
print('arbres utilisés :', m.n_estimators_)
print('erreur', round(mean_squared_error(y_val, m.predict(X_val)), 2))
```

```text
arbres utilisés : 51
erreur 1.29
```

Avec `n_iter_no_change=20`, l'entraînement s'arrête quand 20 arbres de suite n'apportent plus rien sur la part mise de côté.

## Les réglages, dans l'ordre

- `learning_rate` : commence à 0,1. Plus petit donne souvent un peu mieux, mais demande plus d'arbres.
- Le nombre d'arbres : laisse l'arrêt automatique décider.
- `max_depth` : de 2 à 6. Des arbres courts suffisent.
- `subsample` : une valeur comme 0,8 ajoute du hasard et limite le surapprentissage.

## XGBoost, LightGBM, CatBoost

Ces bibliothèques appliquent la même idée, en plus rapide, avec des raffinements. Dans scikit-learn, `HistGradientBoostingClassifier` s'en approche et accepte les valeurs manquantes. Sur des données en tableau, cette famille est souvent la meilleure.

## À toi

Dans le premier bloc, essaie `taux = 1`, puis `taux = 0.01`. Que devient l'erreur après 100 arbres ? Pourquoi une erreur d'entraînement plus basse n'est-elle pas forcément une bonne nouvelle ?
