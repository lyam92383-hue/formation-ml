# La rétropropagation pas à pas

## Le même but, avec plus de réglages

Pour entraîner un réseau, il faut le gradient de l'erreur par rapport à **chaque** poids. La rétropropagation les calcule tous en un seul passage, de la sortie vers l'entrée.

## La règle de la chaîne

Si `w` change `u`, et que `u` change `y`, alors l'effet de `w` sur `y` est le produit des deux effets.

```python
w, x = 2.0, 3.0
u = w * x - 1
y = u ** 2

dy_du = 2 * u
du_dw = x
print('gradient', dy_du * du_dw)
```

```text
gradient 30.0
```

Un réseau est une longue chaîne de ce genre. On multiplie les effets, maillon après maillon.

## Un réseau à une couche cachée

Reprenons XOR, cette fois sans choisir les poids. D'abord le calcul **vers l'avant**, en gardant les résultats intermédiaires :

```python
import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)

alea = np.random.default_rng(0)
W1, b1 = alea.normal(size=(2, 8)), np.zeros(8)
W2, b2 = alea.normal(size=(8, 1)), np.zeros(1)

def avant(X):
    h = np.tanh(X @ W1 + b1)
    p = 1 / (1 + np.exp(-(h @ W2 + b2)))
    return h, p

h, p = avant(X)
print(h.shape, p.shape)
print(p.ravel().round(2))
```

```text
(4, 8) (4, 1)
[0.5  0.64 0.63 0.75]
```

La couche cachée utilise `tanh`, une activation en forme de S entre −1 et 1.

## Vers l'arrière

```python
def arriere(X, y, h, p):
    n = len(X)
    d2 = (p - y) / n                    # effet sur la somme de sortie
    gW2, gb2 = h.T @ d2, d2.sum(axis=0)
    d1 = (d2 @ W2.T) * (1 - h ** 2)     # on remonte à travers W2, puis tanh
    gW1, gb1 = X.T @ d1, d1.sum(axis=0)
    return gW1, gb1, gW2, gb2
```

- `p - y` vient de la perte logistique combinée à la sigmoïde : la formule se simplifie ainsi.
- `W2.T` renvoie l'erreur vers les neurones cachés, en proportion de leur poids.
- `1 - h²` est la dérivée de `tanh`.

## Vérifier avant de croire

Une erreur de signe ne provoque aucun message. On compare donc à un calcul direct : bouger un poids d'un rien et regarder la perte.

```python
def perte():
    _, p = avant(X)
    return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))

gW1, _, _, _ = arriere(X, y, *avant(X))
eps = 1e-5
W1[0, 0] += eps; haut = perte()
W1[0, 0] -= 2 * eps; bas = perte()
W1[0, 0] += eps
print('formule', gW1[0, 0].round(6), '| numérique', round((haut - bas) / (2 * eps), 6))
```

```text
formule -0.024568 | numérique -0.024568
```

Les deux nombres coïncident.

## Entraîner

```python
for etape in range(2001):
    h, p = avant(X)
    if etape % 500 == 0:
        print(etape, 'perte', perte().round(4))
    gW1, gb1, gW2, gb2 = arriere(X, y, h, p)
    W1 -= 0.5 * gW1; b1 -= 0.5 * gb1
    W2 -= 0.5 * gW2; b2 -= 0.5 * gb2

print(avant(X)[1].ravel().round(2))
```

```text
0 perte 0.7414
500 perte 0.0068
1000 perte 0.0029
1500 perte 0.0018
2000 perte 0.0013
[0. 1. 1. 0.]
```

Le réseau a appris XOR. PyTorch fera ces dérivées à ta place, mais tu sais maintenant ce qu'il calcule.

## Quand le gradient disparaît

Chaque `tanh` multiplie le gradient par un nombre inférieur à 1. Après vingt couches, il ne reste presque rien, et les premières couches n'apprennent plus. ReLU, la normalisation et les connexions directes entre couches limitent ce problème.

## À toi

Remplace la ligne de `d1` par une version fausse, sans `(1 - h ** 2)`. La vérification numérique le détecte-t-elle ?
