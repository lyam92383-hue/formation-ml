# Les forêts aléatoires

## L'avis de la foule

Un arbre profond est instable : il se trompe, mais jamais deux fois de la même façon si on change ses données. Une forêt aléatoire en entraîne des centaines, tous un peu différents, et réunit leurs réponses. Les erreurs qui vont dans des sens opposés se compensent.

## Pourquoi ça marche

Imagine des votants qui ont raison 60 % du temps, chacun de son côté :

```python
import numpy as np

alea = np.random.default_rng(8)
for n in (1, 11, 101, 501):
    votes = alea.random((5000, n)) < 0.6
    print(n, 'votants : la majorité a raison', round((votes.mean(axis=1) > 0.5).mean() * 100), '% du temps')
```

```text
1 votants : la majorité a raison 60 % du temps
11 votants : la majorité a raison 75 % du temps
101 votants : la majorité a raison 98 % du temps
501 votants : la majorité a raison 100 % du temps
```

Cela suppose des erreurs **indépendantes**. Cent copies du même arbre n'apportent rien. Il faut donc les rendre différents.

## Deux sources de hasard

- **Les lignes** : chaque arbre reçoit un tirage avec remise. Certaines lignes y sont plusieurs fois, d'autres pas du tout.
- **Les colonnes** : à chaque question, l'arbre ne regarde qu'une partie des variables, tirée au sort.

```python
tirage = alea.integers(0, 1000, 1000)
print('part des lignes vues par un arbre :', round(len(set(tirage.tolist())) / 1000, 2))
```

```text
part des lignes vues par un arbre : 0.65
```

Environ un tiers des lignes n'est pas vu par un arbre donné. On peut s'en servir pour le noter : c'est le score **hors sac**, sans jeu de validation à part.

## Un arbre contre une forêt

```python
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
arbre = DecisionTreeClassifier(random_state=0)
foret = RandomForestClassifier(n_estimators=200, oob_score=True, random_state=0)

print('arbre', cross_val_score(arbre, X, y, cv=5).mean().round(3))
print('forêt', cross_val_score(foret, X, y, cv=5).mean().round(3))
foret.fit(X, y)
print('hors sac', round(foret.oob_score_, 3))
```

```text
arbre 0.917
forêt 0.96
hors sac 0.965
```

## Quelles variables comptent ?

La méthode la plus parlante : mélanger une colonne au hasard et regarder de combien le score baisse.

```python
from sklearn.inspection import permutation_importance
from sklearn.model_selection import train_test_split

noms = load_breast_cancer().feature_names
X_train, X_val, y_train, y_val = train_test_split(X, y, random_state=0, stratify=y)
foret.fit(X_train, y_train)
r = permutation_importance(foret, X_val, y_val, n_repeats=5, random_state=0)
for i in r.importances_mean.argsort()[::-1][:4]:
    print(noms[i], r.importances_mean[i].round(3))
```

```text
worst concave points 0.007
mean concave points 0.006
mean concavity 0.004
worst symmetry 0.004
```

Les valeurs sont petites, car beaucoup de colonnes se ressemblent : quand l'une est brouillée, une autre la remplace. « Peu importante » veut donc parfois dire « remplaçable ».

## Les réglages

- `n_estimators` : plus il y en a, plus le résultat est stable, et plus c'est long. En ajouter ne fait pas surapprendre.
- `max_features` : moins de colonnes par question donne des arbres plus variés.
- `min_samples_leaf` : à augmenter si les données sont bruitées.

Une forêt donne souvent un bon résultat sans réglage. C'est un excellent deuxième modèle, juste après la référence linéaire.

## À toi

Compare 5, 50 et 200 arbres. À partir de combien le score ne bouge-t-il presque plus ?
