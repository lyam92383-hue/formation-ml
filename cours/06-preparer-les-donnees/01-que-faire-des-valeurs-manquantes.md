# Que faire des valeurs manquantes

## Un trou n'est pas un zéro

Un formulaire mal rempli, un capteur en panne, une question ajoutée en cours de route : presque tous les vrais fichiers ont des trous. La plupart des modèles refusent de tourner avec. Et remplacer un trou par 0 invente souvent une information fausse.

## Compter d'abord

```python
import numpy as np
import pandas as pd

alea = np.random.default_rng(11)
n = 1000
df = pd.DataFrame({'age': alea.normal(42, 12, n).clip(18, 90).round(),
                   'revenu': alea.lognormal(7.6, 0.4, n).round()})
z = 0.0012 * df['revenu'] - 0.03 * df['age'] - 1
df['achat'] = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)

# Les hauts revenus répondent moins souvent
cache = alea.random(n) < np.where(df['revenu'] > 2500, 0.5, 0.1)
df.loc[cache, 'revenu'] = np.nan
df.loc[alea.random(n) < 0.05, 'age'] = np.nan
print(df.isna().mean().round(3))
```

```text
age       0.041
revenu    0.210
achat     0.000
dtype: float64
```

## Pourquoi est-ce vide ?

C'est la question la plus utile, et elle demande de connaître les données.

- **Par hasard** : une ligne perdue. Remplacer ne pose pas de gros problème.
- **Pour une raison visible ailleurs** : les plus âgés remplissent moins un champ en ligne.
- **À cause de la valeur elle-même** : les hauts revenus ne répondent pas. Ici, l'absence est une information.

```python
print(df.groupby(df['revenu'].isna())['achat'].mean().round(3))
```

```text
revenu
False    0.496
True     0.724
Name: achat, dtype: float64
```

Le taux d'achat diffère entre ceux qui ont répondu et les autres. Supprimer les lignes vides jetterait donc une partie du signal.

## Remplacer, et le signaler

```python
from sklearn.impute import SimpleImputer

X = df[['age', 'revenu']]
remplir = SimpleImputer(strategy='median', add_indicator=True)
print(X.iloc[:5])
print(pd.DataFrame(remplir.fit_transform(X), columns=remplir.get_feature_names_out()).iloc[:5])
```

```text
    age  revenu
0  42.0  2100.0
1  58.0     NaN
2  57.0  1733.0
3  36.0  2467.0
4  38.0  2509.0
    age  revenu  missingindicator_age  missingindicator_revenu
0  42.0  2100.0                   0.0                      0.0
1  58.0  1886.5                   0.0                      1.0
2  57.0  1733.0                   0.0                      0.0
3  36.0  2467.0                   0.0                      0.0
4  38.0  2509.0                   0.0                      0.0
```

La médiane résiste mieux aux valeurs extrêmes que la moyenne. `add_indicator=True` ajoute une colonne qui vaut 1 quand la valeur manquait.

## Est-ce utile ici ?

```python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

for signaler in (False, True):
    m = make_pipeline(SimpleImputer(strategy='median', add_indicator=signaler), StandardScaler(), LogisticRegression())
    s = cross_val_score(m, X, df['achat'], cv=5, scoring='roc_auc')
    print('avec indicateur' if signaler else 'sans indicateur', s.mean().round(3))
```

```text
sans indicateur 0.706
avec indicateur 0.742
```

Le score utilisé, l'**AUC**, vaut 0,5 pour le hasard et 1 pour un classement parfait. Il mesure si les acheteurs reçoivent bien des probabilités plus hautes que les autres.

## Les autres options

- **Supprimer la colonne** si presque tout manque et que l'absence ne dit rien.
- **Une catégorie « inconnu »** pour du texte.
- **Laisser le modèle s'en charger** : `HistGradientBoostingClassifier` accepte les trous.

## À toi

Remplace `'median'` par `'mean'`, puis par `'constant'` (qui met 0). Laquelle abîme le plus le score sans indicateur ?
