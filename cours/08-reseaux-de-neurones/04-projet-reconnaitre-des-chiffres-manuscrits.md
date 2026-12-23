# Projet : reconnaître des chiffres manuscrits

## Le but

Lire un chiffre écrit à la main. scikit-learn fournit 1797 vraies petites images de 8 × 8 pixels : assez pour comprendre toute la démarche, et assez peu pour tourner dans ton navigateur.

## Regarder les images

```python
import matplotlib.pyplot as plt
import numpy as np
from sklearn.datasets import load_digits

chiffres = load_digits()
print(chiffres.images.shape, '| valeurs de', chiffres.images.min(), 'à', chiffres.images.max())

fig, axes = plt.subplots(2, 8, figsize=(8, 2.4))
for i, ax in enumerate(axes.ravel()):
    ax.imshow(chiffres.images[i], cmap='gray_r')
    ax.set_title(chiffres.target[i], fontsize=10)
    ax.axis('off')
plt.show()
```

```text
(1797, 8, 8) | valeurs de 0.0 à 16.0
```

![Seize petites images en niveaux de gris de chiffres écrits à la main, avec leur étiquette](../figures/chiffres.png)

Pour l'ordinateur, une image est un tableau de nombres. On l'aplatit en une ligne de 64 valeurs, qu'on ramène entre 0 et 1.

## Une référence

```python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X, y = chiffres.data / 16, chiffres.target
X_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
X_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.25, random_state=0, stratify=y_reste)

ref = LogisticRegression(max_iter=2000).fit(X_train, y_train)
print('régression logistique :', round(ref.score(X_val, y_val), 3))
```

```text
régression logistique : 0.967
```

Elle est déjà très bonne. Un réseau doit faire mieux pour mériter sa place.

## Un réseau

```python
from sklearn.neural_network import MLPClassifier

for couches in ((32,), (128,), (128, 64)):
    m = MLPClassifier(couches, learning_rate_init=0.005, max_iter=300, random_state=0).fit(X_train, y_train)
    parametres = sum(w.size for w in m.coefs_ + m.intercepts_)
    print(couches, '|', parametres, 'paramètres | validation', round(m.score(X_val, y_val), 3))
```

```text
(32,) | 2410 paramètres | validation 0.978
(128,) | 9610 paramètres | validation 0.969
(128, 64) | 17226 paramètres | validation 0.972
```

Le plus petit réseau fait aussi bien que les autres, avec bien moins de paramètres. Le gain sur la référence reste modeste : quelques images sur 360. Plus gros ne veut pas dire mieux.

## Les erreurs

```python
from sklearn.metrics import confusion_matrix

final = MLPClassifier((32,), learning_rate_init=0.005, max_iter=300, random_state=0).fit(X_reste, y_reste)
pred = final.predict(X_test)
print('test', round((pred == y_test).mean(), 3))

C = confusion_matrix(y_test, pred)
np.fill_diagonal(C, 0)
for v, p in np.argwhere(C >= 1)[:8].tolist():
    print('un', v, 'lu comme un', p, ':', C[v, p], 'fois')
```

```text
test 0.967
un 1 lu comme un 8 : 1 fois
un 2 lu comme un 4 : 1 fois
un 4 lu comme un 1 : 1 fois
un 4 lu comme un 8 : 1 fois
un 5 lu comme un 3 : 1 fois
un 6 lu comme un 1 : 1 fois
un 7 lu comme un 9 : 1 fois
un 8 lu comme un 1 : 2 fois
```

Affiche ces images : certaines sont ambiguës même pour toi.

## L'image déplacée d'un pixel

```python
def decaler(X):
    return np.roll(X.reshape(-1, 8, 8), 1, axis=2).reshape(-1, 64)

print('images centrées', round(final.score(X_test, y_test), 3))
print('décalées d\'un pixel', round(final.score(decaler(X_test), y_test), 3))
```

```text
images centrées 0.967
décalées d'un pixel 0.45
```

Le score s'effondre. Pour ce réseau, chaque pixel est une colonne sans lien avec ses voisines : un chiffre déplacé est un inconnu. Les **réseaux convolutifs** corrigent cela en faisant glisser les mêmes petits filtres sur toute l'image.

## Le même projet avec une convolution

À lancer sur ton ordinateur, avec le jeu MNIST de 70 000 images de 28 × 28 pixels, après `pip install torch torchvision` :

```python local
import torch
from torch import nn
from torchvision import datasets, transforms

train = datasets.MNIST('donnees', train=True, download=True, transform=transforms.ToTensor())
chargeur = torch.utils.data.DataLoader(train, batch_size=100, shuffle=True)

modele = nn.Sequential(
    nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
    nn.Flatten(), nn.Linear(32 * 7 * 7, 10),
)
critere = nn.CrossEntropyLoss()
optimiseur = torch.optim.Adam(modele.parameters(), lr=0.001)

for images, etiquettes in chargeur:
    perte = critere(modele(images), etiquettes)
    optimiseur.zero_grad()
    perte.backward()
    optimiseur.step()
print('perte du dernier lot', perte.item())
```

## Pour aller plus loin

- Ajoute à l'entraînement des copies décalées d'un pixel. C'est l'**augmentation de données**. Le score sur les images décalées remonte-t-il ?
- Dans la version MNIST, ajoute l'évaluation sur le jeu de test avec `train=False`.
