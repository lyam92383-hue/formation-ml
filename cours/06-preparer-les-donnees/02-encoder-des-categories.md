# Encoder des catégories

## Un modèle ne lit que des nombres

« Lyon », « rouge » ou « taille M » doivent devenir des nombres. La façon de le faire change ce que le modèle croit comprendre.

## Un-parmi-n

On crée une colonne par valeur, avec un 1 au bon endroit.

```python
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

df = pd.DataFrame({'couleur': ['rouge', 'bleu', 'vert', 'bleu'], 'taille': ['S', 'L', 'M', 'S']})

enc = OneHotEncoder(sparse_output=False, handle_unknown='ignore')
print(enc.fit_transform(df[['couleur']]))
print(enc.get_feature_names_out())
```

```text
[[0. 1. 0.]
 [1. 0. 0.]
 [0. 0. 1.]
 [1. 0. 0.]]
['couleur_bleu' 'couleur_rouge' 'couleur_vert']
```

Aucun ordre n'est inventé entre les couleurs. C'est le bon choix par défaut quand il y a peu de valeurs différentes.

## La valeur jamais vue

Un jour, une couleur nouvelle arrive :

```python
print(enc.transform(pd.DataFrame({'couleur': ['violet']})))
```

```text
[[0. 0. 0.]]
```

Grâce à `handle_unknown='ignore'`, la ligne ne contient que des zéros au lieu de provoquer une erreur. Pense à ce cas dès le départ : il arrive toujours.

## Quand l'ordre existe

Pour des tailles, S < M < L a un sens. On le garde, en donnant l'ordre soi-même :

```python
from sklearn.preprocessing import OrdinalEncoder

ordre = OrdinalEncoder(categories=[['S', 'M', 'L']])
print(ordre.fit_transform(df[['taille']]).ravel())
```

```text
[0. 2. 1. 0.]
```

Sans la liste, scikit-learn prendrait l'ordre alphabétique : L, M, S.

## Quand il y a trop de valeurs

Un code postal a des milliers de valeurs possibles, donc des milliers de colonnes. Trois solutions :

- **Regrouper** : du code postal au département, ou tout ce qui est rare dans « autre ».
- **Compter** : remplacer la valeur par sa fréquence.
- **Encoder par la cible** : remplacer la ville par la moyenne de la réponse dans cette ville.

La dernière est puissante et dangereuse, car elle utilise la réponse. `TargetEncoder` calcule ces moyennes par validation croisée pour éviter la fuite.

```python
import numpy as np
from sklearn.preprocessing import TargetEncoder

alea = np.random.default_rng(12)
villes = alea.choice(['Lyon', 'Lille', 'Brest'], 300)
prix = np.array([{'Lyon': 4500, 'Lille': 3300, 'Brest': 2700}[v] for v in villes]) + alea.normal(0, 200, 300)

cible = TargetEncoder(random_state=0).fit(villes.reshape(-1, 1), prix)
print(dict(zip(cible.categories_[0].tolist(), cible.encodings_[0].round().tolist())))
```

```text
{'Brest': 2704.0, 'Lille': 3311.0, 'Lyon': 4501.0}
```

## Et avec des arbres ?

Un arbre découpe par seuils. Avec un codage par numéros, il peut isoler une valeur en plusieurs questions. L'ordre inventé le gêne donc moins qu'un modèle linéaire, mais il ne l'aide pas non plus.

## À toi

Retire `handle_unknown='ignore'` et relance les deux premiers blocs. Lis bien le message d'erreur : tu le reverras.
