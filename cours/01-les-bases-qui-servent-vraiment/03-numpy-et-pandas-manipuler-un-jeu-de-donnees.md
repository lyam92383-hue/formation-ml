# NumPy et pandas : manipuler un jeu de données

## Deux outils, deux rôles

**NumPy** calcule vite sur des tableaux de nombres. **pandas** ajoute des noms de colonnes, des dates et du texte, comme dans un tableur. Les modèles, eux, reçoivent des tableaux de nombres.

## NumPy : calculer sans boucle

```python
import numpy as np

surfaces = np.array([25, 40, 60, 80])
prix = np.array([110000, 150000, 210000, 260000])

print(prix / surfaces)
print(surfaces.mean(), surfaces.max())
print(prix[surfaces > 50])
```

```text
[4400. 3750. 3500. 3250.]
51.25 80
[210000 260000]
```

L'opération s'applique à toutes les cases d'un coup. La dernière ligne garde seulement les prix des logements de plus de 50 m².

## La forme d'un tableau

En machine learning, on range les données ainsi : une ligne par exemple, une colonne par variable. La **forme** donne ces deux nombres.

```python
X = np.array([[25, 1], [40, 2], [60, 3], [80, 4]])

print(X.shape)
print(X[:, 0])
print(X.mean(axis=0))
```

```text
(4, 2)
[25 40 60 80]
[51.25  2.5 ]
```

`X[:, 0]` veut dire « toutes les lignes, colonne 0 ». `axis=0` calcule la moyenne de chaque colonne. Beaucoup d'erreurs viennent d'une forme inattendue : affiche-la souvent.

## pandas : un tableau avec des noms

Ces logements sont inventés pour l'exemple :

```python
import pandas as pd

df = pd.DataFrame({
    'ville': ['Lyon', 'Lille', 'Lyon', 'Nantes', 'Lille', 'Nantes'],
    'surface': [40, 55, 70, 38, 90, 62],
    'prix': [190000, 165000, 320000, 150000, 255000, 235000],
})

print(df.head(3))
print(df.shape)
```

```text
   ville  surface    prix
0   Lyon       40  190000
1  Lille       55  165000
2   Lyon       70  320000
(6, 3)
```

## Les gestes que tu feras tout le temps

```python
df['prix_m2'] = df['prix'] / df['surface']

grands = df[df['surface'] > 50]
print(grands[['ville', 'surface']])

print(df.groupby('ville')['prix_m2'].mean().round())
```

```text
    ville  surface
1   Lille       55
2    Lyon       70
4   Lille       90
5  Nantes       62
ville
Lille     2917.0
Lyon      4661.0
Nantes    3869.0
Name: prix_m2, dtype: float64
```

Dans l'ordre : créer une colonne, filtrer des lignes, choisir des colonnes, résumer par groupe.

## Faire connaissance avec un fichier

Avec un vrai fichier, on commence par `df = pd.read_csv('logements.csv')`, puis toujours par les mêmes questions :

```python
print(df.dtypes)
print(df.isna().sum())
print(df['prix'].describe().round())
```

```text
ville       object
surface      int64
prix         int64
prix_m2    float64
dtype: object
ville      0
surface    0
prix       0
prix_m2    0
dtype: int64
count         6.0
mean     219167.0
std       63672.0
min      150000.0
25%      171250.0
50%      212500.0
75%      250000.0
max      320000.0
Name: prix, dtype: float64
```

- Quel est le type de chaque colonne ? Un prix lu comme du texte cache souvent un symbole ou une virgule.
- Où manque-t-il des valeurs ?
- Le minimum et le maximum sont-ils possibles ?

## À toi

Ajoute une ligne pour un logement de 45 m² à Lyon, vendu 205000 €. Quel est maintenant le prix moyen au m² dans cette ville ?
