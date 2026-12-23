# Un neurone, puis une couche

## Tu connais déjà le neurone

Une somme pondérée, une constante, puis une fonction : c'est la régression logistique. Un neurone fait exactement cela.

```python
import numpy as np

def relu(z):
    return np.maximum(0, z)

x = np.array([3, 4])
poids = np.array([2, -1])
biais = 0.5
print(relu(x @ poids + biais))
```

```text
2.5
```

La fonction finale s'appelle l'**activation**. **ReLU** laisse passer les nombres positifs et remplace les négatifs par 0. Le signe `@` calcule la somme des produits.

## Une couche : plusieurs neurones d'un coup

Chaque neurone regarde les mêmes entrées avec ses propres poids. On range ces poids dans une matrice, une colonne par neurone.

```python
W = np.array([[2, -1, 0.5],
              [-1, 0, 1]])
b = np.array([0.5, 1, -2])
print(W.shape)
print(relu(x @ W + b))
```

```text
(2, 3)
[2.5 0.  3.5]
```

2 entrées, 3 neurones : 6 poids et 3 biais, soit 9 paramètres.

## Pourquoi une activation ?

Sans elle, deux couches de suite reviennent à une seule :

```python
alea = np.random.default_rng(19)
A, B = alea.normal(size=(2, 4)), alea.normal(size=(4, 1))
print((x @ A) @ B, x @ (A @ B))
```

```text
[-5.18646725] [-5.18646725]
```

Les deux calculs donnent le même résultat. On aurait un modèle linéaire, quel que soit le nombre de couches. L'activation casse cette équivalence et permet les courbes.

## Ce qu'une droite ne sait pas faire

Le problème **XOR** : répondre 1 si une seule des deux entrées vaut 1. Aucune droite ne sépare ces quatre points. Deux neurones cachés suffisent, avec des poids choisis à la main :

```python
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
W1 = np.array([[1, 1], [1, 1]])
b1 = np.array([0, -1])
W2 = np.array([1, -2])

cachee = relu(X @ W1 + b1)
print(cachee)
print('sortie', cachee @ W2)
```

```text
[[0 0]
 [1 0]
 [1 0]
 [2 1]]
sortie [0 1 1 0]
```

Le premier neurone compte les entrées actives. Le second ne s'allume que si les deux le sont, et la sortie le soustrait deux fois. La couche cachée a fabriqué de nouvelles variables, comme tu l'as fait à la main au module 6. Un réseau apprend à les fabriquer seul.

## Laisser l'entraînement trouver

```python
from sklearn.datasets import make_moons
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

X, y = make_moons(600, noise=0.2, random_state=0)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)
droite = LogisticRegression().fit(X_train, y_train)
reseau = MLPClassifier((16, 16), max_iter=2000, random_state=0).fit(X_train, y_train)
print('droite', round(droite.score(X_test, y_test), 3))
print('réseau', round(reseau.score(X_test, y_test), 3))
```

```text
droite 0.867
réseau 0.94
```

Va aussi voir la page **Labo** du site : tu y poses des points et tu regardes un petit réseau chercher sa frontière.

## À toi

Combien de paramètres a ce réseau, avec 2 entrées, deux couches de 16 et 1 sortie ? Vérifie avec `sum(w.size for w in reseau.coefs_ + reseau.intercepts_)`.
