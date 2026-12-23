# Projet : prédire le départ d'un client

## La question

Une entreprise veut appeler les clients qui risquent de partir. Son équipe peut passer **100 appels**. Le modèle doit donc fournir une liste, classée par risque. C'est cette contrainte qui guide tout le projet.

## Les données

Des clients inventés, avec des règles proches de la réalité : on part davantage au début, sans engagement et après plusieurs appels au support.

```python
import numpy as np
import pandas as pd

alea = np.random.default_rng(10)
n = 4000
df = pd.DataFrame({
    'anciennete': alea.integers(1, 72, n),
    'engagement': alea.integers(0, 2, n),
    'appels_support': alea.poisson(1.2, n),
    'facture': alea.normal(45, 15, n).clip(10).round(2),
    'retards': alea.poisson(0.4, n),
})
z = (-2.2 - 0.03 * df['anciennete'] - 1.1 * df['engagement'] + 0.55 * df['appels_support']
     + 0.02 * df['facture'] + 0.5 * df['retards']
     + 1.2 * ((df['anciennete'] < 12) & (df['appels_support'] >= 2)))
df['parti'] = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)
print(df.head())
print('part de départs :', df['parti'].mean().round(3))
```

```text
   anciennete  engagement  appels_support  facture  retards  parti
0          56           1               1    24.42        0      0
1          68           1               2    39.73        0      0
2          19           0               1    64.15        0      0
3          15           0               3    45.08        0      1
4          57           1               2    33.38        2      1
part de départs : 0.172
```

## Une référence qui a du sens

Que ferait l'équipe sans modèle ? Peut-être appeler ceux qui ont le plus contacté le support. C'est cette règle qu'il faut battre, et pas le hasard.

```python
from sklearn.model_selection import train_test_split

X, y = df.drop(columns='parti'), df['parti']
X_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
X_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.33, random_state=0, stratify=y_reste)

def departs_trouves(scores, vrais, appels=100):
    choisis = np.argsort(-np.asarray(scores), kind='stable')[:appels]
    return int(np.asarray(vrais)[choisis].sum())

print('au hasard, on en trouverait environ', round(100 * y_val.mean()))
print('règle « appels au support » :', departs_trouves(X_val['appels_support'], y_val))
```

```text
au hasard, on en trouverait environ 17
règle « appels au support » : 41
```

## Comparer trois modèles

```python
from sklearn.ensemble import GradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

modeles = {
    'logistique': make_pipeline(StandardScaler(), LogisticRegression()),
    'forêt': RandomForestClassifier(300, min_samples_leaf=10, random_state=0),
    'boosting': GradientBoostingClassifier(n_estimators=150, learning_rate=0.05, max_depth=3, random_state=0),
}
for nom, m in modeles.items():
    m.fit(X_train, y_train)
    print(nom, ':', departs_trouves(m.predict_proba(X_val)[:, 1], y_val), 'départs sur 100 appels')
```

```text
logistique : 64 départs sur 100 appels
forêt : 62 départs sur 100 appels
boosting : 64 départs sur 100 appels
```

Si les écarts sont de quelques départs seulement, ils peuvent venir du hasard. Le plus simple reste alors un bon choix.

## Le test, une seule fois

On retient la régression logistique, facile à expliquer à l'équipe.

```python
final = modeles['logistique'].fit(X_reste, y_reste)
p = final.predict_proba(X_test)[:, 1]
print('modèle :', departs_trouves(p, y_test), '| règle simple :', departs_trouves(X_test['appels_support'], y_test))
```

```text
modèle : 47 | règle simple : 39
```

L'avance sur la règle simple est plus petite que pendant la validation. C'est fréquent, et c'est pour cela qu'on annonce le score de test, pas celui de validation.

## Expliquer

```python
coefs = pd.Series(final[-1].coef_[0], index=X.columns)
print(coefs.sort_values().round(2))
```

```text
anciennete       -0.74
engagement       -0.60
facture           0.30
retards           0.32
appels_support    0.79
dtype: float64
```

Un coefficient positif augmente le risque annoncé. L'équipe peut vérifier que ces signes correspondent à son expérience.

## Attention à la conclusion

Le modèle dit **qui** risque de partir, pas ce qui le ferait rester. Pour savoir si l'appel sert à quelque chose, il faut comparer deux groupes tirés au sort, l'un appelé et l'autre non.

## Pour aller plus loin

- Un appel coûte 2 € et un client gardé rapporte 60 €. Si un appel sur cinq convainc un client sur le départ, l'opération est-elle rentable ?
- Refais le classement pour 30 appels, puis pour 300. L'avantage du modèle est-il le même ?
