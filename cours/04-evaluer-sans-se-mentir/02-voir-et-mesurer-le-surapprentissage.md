# Voir et mesurer le surapprentissage

## Apprendre par cœur

Un modèle **surapprend** quand il retient les détails de ses exemples, y compris le hasard, au lieu de la tendance. Il brille à l'entraînement et déçoit ensuite.

## Le voir sur une courbe

On prend 15 points autour d'une courbe simple, puis on ajuste des polynômes de plus en plus souples.

```python
import numpy as np

alea = np.random.default_rng(6)
def vraie(x):
    return np.sin(2 * x)

x_train = np.sort(alea.uniform(0, 3, 15))
y_tr = vraie(x_train) + alea.normal(0, 0.2, 15)
x_nouv = np.sort(alea.uniform(0.1, 2.9, 200))
y_nouv = vraie(x_nouv) + alea.normal(0, 0.2, 200)

for degre in (1, 3, 5, 9, 12):
    p = np.polynomial.Polynomial.fit(x_train, y_tr, degre)
    e_train = np.mean((p(x_train) - y_tr) ** 2)
    e_nouv = np.mean((p(x_nouv) - y_nouv) ** 2)
    print(f'degré {degre:<3} entraînement {e_train:.3f}   nouveau {e_nouv:.3f}')
```

```text
degré 1   entraînement 0.380   nouveau 0.187
degré 3   entraînement 0.022   nouveau 0.095
degré 5   entraînement 0.019   nouveau 0.081
degré 9   entraînement 0.005   nouveau 0.098
degré 12  entraînement 0.004   nouveau 0.648
```

L'erreur d'entraînement baisse toujours quand on ajoute de la souplesse. L'erreur sur des points nouveaux baisse, puis remonte.

```python
import matplotlib.pyplot as plt

grille = np.linspace(x_train.min(), x_train.max(), 300)
plt.figure(figsize=(7, 4))
plt.scatter(x_train, y_tr, color='black', zorder=3, label='exemples')
for degre, couleur in ((1, '#e08a1e'), (5, '#3d5af3'), (12, '#c2305a')):
    p = np.polynomial.Polynomial.fit(x_train, y_tr, degre)
    plt.plot(grille, p(grille), color=couleur, label=f'degré {degre}')
plt.ylim(-2, 2)
plt.legend()
plt.show()
```

![Trois courbes sur les mêmes points : une droite trop raide, une courbe qui suit la tendance, et une courbe de degré 12 qui oscille entre les points](../figures/surapprentissage.png)

La droite est trop simple : elle **sous-apprend**. Le degré 12 passe près de chaque point, mais fait n'importe quoi entre eux.

## Lire les deux scores

- **Les deux sont mauvais** : modèle trop simple ou variables insuffisantes.
- **Bon à l'entraînement, nettement moins bon en validation** : surapprentissage.
- **Les deux sont bons et proches** : c'est ce qu'on cherche.

## Sur un arbre de décision

```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.4, random_state=0, stratify=y)

libre = DecisionTreeClassifier(random_state=0).fit(X_train, y_train)
court = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)
for nom, m in (('sans limite', libre), ('profondeur 3', court)):
    print(nom, '| entraînement', round(m.score(X_train, y_train), 3), '| validation', round(m.score(X_val, y_val), 3))
```

```text
sans limite | entraînement 1.0 | validation 0.939
profondeur 3 | entraînement 0.974 | validation 0.921
```

Sans limite, l'arbre atteint 100 % à l'entraînement : il a une règle pour chaque exemple.

## Que faire ?

- **Plus de données** : c'est le remède le plus sûr, quand c'est possible.
- **Un modèle plus simple** : moins de profondeur, moins de variables.
- **La régularisation** : on ajoute à l'erreur une pénalité sur la taille des coefficients. C'est ce que fait `Ridge`.
- **S'arrêter plus tôt**, pour les modèles qui s'entraînent par étapes.

## À toi

Passe de 15 à 150 exemples dans le premier bloc. Le degré 12 surapprend-il encore autant ?
