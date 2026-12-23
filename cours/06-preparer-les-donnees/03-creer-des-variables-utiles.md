# Créer des variables utiles

## Donner au modèle ce que tu sais déjà

Un modèle voit des colonnes, pas le monde. Si tu sais que les gens louent plus de vélos aux heures de bureau, donne-lui l'heure et le jour. Une bonne variable apporte souvent plus qu'un modèle plus compliqué.

## Des locations de vélos imaginaires

```python
import numpy as np
import pandas as pd

alea = np.random.default_rng(13)
df = pd.DataFrame({'moment': pd.date_range('2025-01-01', periods=24 * 120, freq='h')})
h, semaine = df['moment'].dt.hour, df['moment'].dt.dayofweek < 5
df['temperature'] = (8 + 6 * np.sin((h - 9) / 24 * 2 * np.pi) + alea.normal(0, 3, len(df))).round(1)
pointe = semaine & h.isin([8, 9, 17, 18])
moyenne = 20 + 90 * pointe + 25 * (~semaine & h.between(11, 18)) + 1.5 * df['temperature'].clip(0)
df['locations'] = alea.poisson(moyenne)
print(df.head(3))
```

```text
               moment  temperature  locations
0 2025-01-01 00:00:00          9.2         41
1 2025-01-01 01:00:00         -6.4         21
2 2025-01-01 02:00:00          5.1         25
```

## Avec la seule température

```python
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

coupe = 24 * 90  # on entraîne sur les 90 premiers jours

def evaluer(X, nom):
    m = LinearRegression().fit(X[:coupe], df['locations'][:coupe])
    e = mean_absolute_error(df['locations'][coupe:], m.predict(X[coupe:]))
    print(f'{nom} : erreur moyenne {e:.1f} locations')

evaluer(df[['temperature']], 'température')
```

```text
température : erreur moyenne 20.3 locations
```

On teste sur les 30 derniers jours, car on veut prédire l'avenir.

## Sortir l'information d'une date

```python
X = df[['temperature']].copy()
X['heure'] = df['moment'].dt.hour
X['week_end'] = (df['moment'].dt.dayofweek >= 5).astype(int)
evaluer(X, '+ heure et week-end')

X['pointe'] = (X['heure'].isin([8, 9, 17, 18]) & (X['week_end'] == 0)).astype(int)
X['balade'] = (X['heure'].between(11, 18) & (X['week_end'] == 1)).astype(int)
evaluer(X, '+ pointe et balade')
```

```text
+ heure et week-end : erreur moyenne 20.8 locations
+ pointe et balade : erreur moyenne 5.0 locations
```

L'heure brute n'aide pas : pour une droite, 23 h serait « plus » que 8 h. C'est la connaissance du sujet qui fait la différence.

## Les recettes qui reviennent

- **Rapports** : prix par m², dépense par commande, dettes sur revenus.
- **Écarts** : jours depuis le dernier achat, différence avec la moyenne habituelle.
- **Logarithme** : pour des montants très étalés, `np.log1p(x)` resserre les grandes valeurs.
- **Résumés du passé** : moyenne des 7 derniers jours, nombre d'achats sur 3 mois.
- **Cycles** : pour que 23 h soit proche de 0 h, on remplace l'heure par un sinus et un cosinus.

```python
heures = np.array([0, 6, 12, 23])
print(np.sin(2 * np.pi * heures / 24).round(2))
print(np.cos(2 * np.pi * heures / 24).round(2))
```

```text
[ 0.    1.    0.   -0.26]
[ 1.    0.   -1.    0.97]
```

Regarde les colonnes de 0 h et de 23 h : elles sont presque identiques.

## Deux pièges

- **La fuite** : une moyenne du passé doit exclure le jour à prédire. Avec pandas, `shift(1)` avant `rolling(7)`.
- **L'abondance** : cent variables créées au hasard ajoutent surtout du bruit. Garde celles qui améliorent la validation.

## À toi

Ajoute la moyenne des locations à la même heure la veille : `df['locations'].shift(24)`. Les 24 premières lignes seront vides, remplis-les avec 0. L'erreur baisse-t-elle encore ?
