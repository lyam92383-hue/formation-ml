# Tout assembler dans un pipeline

## Le problème des étapes éparpillées

Remplir les trous, normaliser, encoder, entraîner : chaque étape apprend quelque chose sur les données d'entraînement, et doit être rejouée à l'identique sur chaque nouvelle ligne. À la main, on finit par en oublier une, ou par créer une fuite. Un **pipeline** les attache ensemble.

## Des données mélangées

```python
import numpy as np
import pandas as pd

alea = np.random.default_rng(14)
n = 1200
df = pd.DataFrame({
    'age': alea.normal(40, 12, n).clip(18, 85).round(),
    'revenu': alea.lognormal(7.6, 0.4, n).round(),
    'ville': alea.choice(['Lyon', 'Lille', 'Brest', 'Nice'], n, p=[0.4, 0.3, 0.2, 0.1]),
    'forfait': alea.choice(['base', 'plus', 'pro'], n),
})
z = 0.0008 * df['revenu'] - 0.03 * df['age'] + df['forfait'].map({'base': -0.8, 'plus': 0, 'pro': 1}) + 0.5 * (df['ville'] == 'Lyon') - 0.8
y = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)
df.loc[alea.random(n) < 0.1, 'revenu'] = np.nan
print(df.head(3))
```

```text
    age  revenu  ville forfait
0  48.0  2934.0   Lyon     pro
1  28.0  1766.0   Nice     pro
2  21.0  3586.0  Lille    base
```

## Une préparation par type de colonne

```python
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

nums = ['age', 'revenu']
cats = ['ville', 'forfait']

preparation = ColumnTransformer([
    ('nums', make_pipeline(SimpleImputer(strategy='median'), StandardScaler()), nums),
    ('cats', OneHotEncoder(handle_unknown='ignore'), cats),
])
modele = Pipeline([('preparation', preparation), ('classeur', LogisticRegression(max_iter=1000))])
```

## Il s'utilise comme un modèle

```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(df, y, test_size=0.25, random_state=0, stratify=y)
modele.fit(X_train, y_train)
print('test', round(modele.score(X_test, y_test), 3))

nouveau = pd.DataFrame([{'age': 33, 'revenu': None, 'ville': 'Paris', 'forfait': 'pro'}])
print('nouveau client', modele.predict_proba(nouveau)[0, 1].round(2))
```

```text
test 0.683
nouveau client 0.71
```

Un revenu absent, une ville jamais vue : le pipeline s'en sort, avec les règles apprises sur l'entraînement.

## Régler la préparation elle-même

Chaque étape a un nom, et on atteint ses réglages avec deux tirets bas.

```python
from sklearn.model_selection import GridSearchCV

recherche = GridSearchCV(modele, {
    'preparation__nums__simpleimputer__strategy': ['median', 'mean'],
    'classeur__C': [0.01, 0.1, 1, 10],
}, cv=5)
recherche.fit(X_train, y_train)
print(recherche.best_params_)
print('validation croisée', round(recherche.best_score_, 3))
```

```text
{'classeur__C': 0.1, 'preparation__nums__simpleimputer__strategy': 'mean'}
validation croisée 0.692
```

À chaque tour, la médiane et les moyennes sont recalculées sur la seule partie d'entraînement. La fuite devient impossible.

## Changer de modèle en une ligne

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score

foret = Pipeline([('preparation', preparation), ('classeur', RandomForestClassifier(200, min_samples_leaf=5, random_state=0))])
print('forêt', cross_val_score(foret, X_train, y_train, cv=5).mean().round(3))
```

```text
forêt 0.682
```

## Ajouter ta propre étape

`FunctionTransformer` transforme une fonction ordinaire en étape de pipeline :

```python
from sklearn.preprocessing import FunctionTransformer

journal = make_pipeline(SimpleImputer(strategy='median'), FunctionTransformer(np.log1p), StandardScaler())
print(journal.fit_transform(X_train[['revenu']])[:3].round(2).ravel())
```

```text
[-0.38 -0.13 -0.84]
```

## À toi

Mets `journal` à la place de la préparation de la colonne `revenu`, en laissant `age` comme avant. Il te faudra trois lignes dans `ColumnTransformer` au lieu de deux.
