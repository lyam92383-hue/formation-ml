# Les fuites de données

## Trop beau pour être vrai

Une **fuite** se produit quand le modèle reçoit, pendant l'entraînement, une information qu'il n'aura pas au moment de prédire. Le score est magnifique, et le modèle échoue une fois en service.

## Fuite n° 1 : la réponse cachée dans une colonne

```python
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

alea = np.random.default_rng(7)
n = 1000
df = pd.DataFrame({'anciennete': alea.integers(1, 60, n), 'appels': alea.poisson(2, n)})
z = -0.04 * df['anciennete'] + 0.4 * df['appels'] - 0.6
df['parti'] = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)
df['frais_cloture'] = np.where(df['parti'] == 1, 15, 0)

def score(colonnes):
    a, b, ya, yb = train_test_split(df[colonnes], df['parti'], random_state=0)
    return round(LogisticRegression(max_iter=1000).fit(a, ya).score(b, yb), 3)

print('avec les frais de clôture :', score(['anciennete', 'appels', 'frais_cloture']))
print('sans :', score(['anciennete', 'appels']))
```

```text
avec les frais de clôture : 1.0
sans : 0.668
```

Les frais de clôture ne sont facturés qu'à ceux qui sont partis. La colonne contient donc la réponse. Le second score est moins flatteur, mais c'est le seul honnête.

## Fuite n° 2 : préparer avant de découper

Ici, 2000 colonnes de pur hasard et des étiquettes à pile ou face. Il n'y a rien à apprendre : le vrai score est de 50 %. On répète l'expérience dix fois pour ne pas dépendre d'un tirage chanceux.

```python
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

avant, dedans = [], []
for _ in range(10):
    X = alea.normal(size=(100, 2000))
    y = alea.integers(0, 2, 100)

    X_choisi = SelectKBest(f_classif, k=20).fit_transform(X, y)
    avant.append(cross_val_score(LogisticRegression(), X_choisi, y, cv=5).mean())

    propre = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression())
    dedans.append(cross_val_score(propre, X, y, cv=5).mean())

print('choix des colonnes avant :', np.mean(avant).round(2))
print('choix dans le pipeline :', np.mean(dedans).round(2))
```

```text
choix des colonnes avant : 0.86
choix dans le pipeline : 0.53
```

Dans le premier cas, on a choisi les 20 colonnes qui collaient le mieux aux réponses de **toutes** les lignes, validation comprise. Le modèle semble avoir du talent. Dans le second, il répond au hasard, ce qui est la vérité.

## Fuite n° 3 : les doublons et les groupes

Si la même personne, la même photo ou la même ligne se trouve à l'entraînement et au test, le modèle n'a qu'à la reconnaître. Cherche les doublons avec `df.duplicated().sum()`, et découpe par personne.

## Fuite n° 4 : le temps

Pour prédire les ventes de mars, tu n'as pas la moyenne de l'année entière. Chaque variable doit pouvoir être calculée avec ce qui était connu **ce jour-là**.

## Comment les repérer

- Un score étonnamment haut : cherche une fuite avant de fêter le résultat.
- Une seule colonne qui pèse presque tout : demande-toi quand elle est remplie.
- Pour chaque colonne, pose la question : « aurai-je cette valeur au moment de prédire ? »
- Mets toute la préparation dans un pipeline, tu le feras au module 6.

## À toi

Dans le deuxième bloc, passe de 2000 colonnes à 50. L'écart entre les deux scores se réduit-il ? Pourquoi ?
