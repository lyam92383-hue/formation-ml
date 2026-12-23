# Le mécanisme d'attention

## Un mot dépend des autres

Dans « Le chat dort car il est fatigué », « il » ne veut rien dire seul. L'**attention** permet à chaque mot de regarder les autres et de prendre chez eux ce qui l'aide.

## Requête, clé, valeur

Chaque mot fabrique trois vecteurs :

- une **requête** : ce que je cherche ;
- une **clé** : ce que je propose ;
- une **valeur** : ce que je transmets si on me choisit.

On compare la requête d'un mot aux clés de tous les autres. Plus elles s'accordent, plus on prend de sa valeur.

## Le calcul complet

```python
import numpy as np

def softmax(s):
    e = np.exp(s - s.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

def attention(Q, K, V):
    scores = Q @ K.T / np.sqrt(K.shape[1])
    poids = softmax(scores)
    return poids @ V, poids
```

Trois lignes : comparer, transformer en poids qui font 1, faire la moyenne. On divise par la racine de la taille des clés pour que les scores ne deviennent pas trop grands, sinon le softmax ne garderait qu'un seul mot.

## Un exemple lisible

On choisit les vecteurs à la main. Première case : « je suis un nom d'animal ». Deuxième case : « je suis un verbe ».

```python
mots = ['chat', 'dort', 'il']
K = np.array([[1.0, 0.0], [0.0, 1.0], [0.0, 0.0]])
Q = np.array([[0.0, 1.0], [1.0, 0.0], [4.0, 0.0]])  # « il » cherche un nom d'animal
V = np.array([[10.0, 0.0], [0.0, 10.0], [0.0, 0.0]])

sortie, poids = attention(Q, K, V)
for m, p in zip(mots, poids):
    print(f'{m:<5}', dict(zip(mots, p.round(2).tolist())))
print('nouveau vecteur de « il » :', sortie[2].round(1))
```

```text
chat  {'chat': 0.25, 'dort': 0.5, 'il': 0.25}
dort  {'chat': 0.5, 'dort': 0.25, 'il': 0.25}
il    {'chat': 0.89, 'dort': 0.05, 'il': 0.05}
nouveau vecteur de « il » : [8.9 0.5]
```

« il » donne la plus grande part de son attention à « chat », et son nouveau vecteur ressemble à celui de « chat ». Dans un vrai modèle, personne n'écrit ces nombres : ils sont appris.

## Ne pas regarder l'avenir

Un modèle qui écrit du texte ne doit pas voir la suite. On masque les mots suivants avant le softmax :

```python
n = 4
scores = np.zeros((n, n))
masque = np.triu(np.ones((n, n)), k=1).astype(bool)
scores[masque] = -np.inf
print(softmax(scores).round(2))
```

```text
[[1.   0.   0.   0.  ]
 [0.5  0.5  0.   0.  ]
 [0.33 0.33 0.33 0.  ]
 [0.25 0.25 0.25 0.25]]
```

Chaque ligne ne répartit son attention que sur les mots déjà écrits.

## Du mécanisme au modèle

- **Plusieurs têtes** : on fait ce calcul plusieurs fois en parallèle, avec des poids différents. L'une peut suivre les pronoms, une autre les accords.
- **La position** : l'attention seule ignore l'ordre des mots. On ajoute donc une information de position.
- **Un bloc** : attention, puis petit réseau de neurones, avec des connexions directes. Un **transformeur** empile ces blocs.

Les modèles de langue apprennent en devinant le mot suivant, sur d'immenses quantités de texte.

## Le coût

Chaque mot regarde tous les autres. Un texte deux fois plus long demande quatre fois plus de poids d'attention. C'est l'une des raisons pour lesquelles la longueur de texte acceptée est limitée.

## À toi

Dans l'exemple, remplace `4.0` par `1.0`, puis par `10.0`. Comment change la répartition de « il » ?
