# La validation croisée

## Un seul découpage dépend de la chance

Avec peu de données, le score change selon les lignes tombées en validation. Voyons à quel point :

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
for graine in range(5):
    X_tr, X_v, y_tr, y_v = train_test_split(X, y, test_size=0.2, random_state=graine)
    m = DecisionTreeClassifier(max_depth=4, random_state=0).fit(X_tr, y_tr)
    print('découpage', graine, ':', round(m.score(X_v, y_v), 3))
```

```text
découpage 0 : 0.956
découpage 1 : 0.947
découpage 2 : 0.939
découpage 3 : 0.912
découpage 4 : 0.895
```

Le modèle et les données sont les mêmes. Seul le tirage change.

## Faire tourner les rôles

La validation croisée découpe les données en `k` parties. Chacune sert une fois de validation, pendant que les autres servent à l'entraînement. On obtient `k` scores au lieu d'un.

```python
from sklearn.model_selection import cross_val_score

modele = DecisionTreeClassifier(max_depth=4, random_state=0)
scores = cross_val_score(modele, X, y, cv=5)
print(scores.round(3))
print('moyenne', scores.mean().round(3), '| écart type', scores.std().round(3))
```

```text
[0.921 0.886 0.939 0.93  0.903]
moyenne 0.916 | écart type 0.019
```

La moyenne est plus fiable qu'un score isolé. L'écart type dit à quel point le résultat dépend du tirage.

## Comparer deux modèles

```python
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

logistique = make_pipeline(StandardScaler(), LogisticRegression())
for nom, m in (('arbre', modele), ('logistique', logistique)):
    s = cross_val_score(m, X, y, cv=5)
    print(nom, s.mean().round(3), '±', s.std().round(3))
```

```text
arbre 0.916 ± 0.019
logistique 0.981 ± 0.007
```

Si l'écart entre deux modèles est plus petit que leur écart type, ne conclus pas trop vite. Garde alors le plus simple.

## Chercher un réglage

`GridSearchCV` essaie chaque réglage avec une validation croisée, puis réentraîne le meilleur sur toutes les données fournies.

```python
from sklearn.model_selection import GridSearchCV

X_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
recherche = GridSearchCV(DecisionTreeClassifier(random_state=0),
                         {'max_depth': [2, 3, 4, 6, 10], 'min_samples_leaf': [1, 5, 20]}, cv=5)
recherche.fit(X_reste, y_reste)
print(recherche.best_params_)
print('validation croisée', round(recherche.best_score_, 3))
print('test', round(recherche.score(X_test, y_test), 3))
```

```text
{'max_depth': 4, 'min_samples_leaf': 1}
validation croisée 0.949
test 0.939
```

Remarque que le test reste dehors. La validation croisée remplace le jeu de **validation**, pas le jeu de test.

## Les variantes utiles

- `StratifiedKFold` garde les proportions de classes. C'est le choix par défaut pour une classification.
- `GroupKFold` garde ensemble les lignes d'une même personne.
- `TimeSeriesSplit` valide toujours sur des dates postérieures à l'entraînement.

## À toi

Compte le nombre d'entraînements lancés par la recherche : 5 profondeurs × 3 tailles de feuille × 5 parties, plus un dernier. Combien en faudrait-il avec un troisième réglage à 4 valeurs ?
