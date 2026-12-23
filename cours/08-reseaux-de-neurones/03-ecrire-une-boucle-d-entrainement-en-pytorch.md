# Écrire une boucle d'entraînement en PyTorch

## Pourquoi PyTorch

PyTorch calcule les gradients tout seul et sait utiliser une carte graphique. Tu écris le calcul vers l'avant, il se charge du retour.

Il ne tourne pas dans le navigateur. Installe-le sur ton ordinateur avec `pip install torch`, ou utilise un notebook en ligne. Les blocs marqués « à lancer sur ton ordinateur » n'ont pas de bouton Exécuter.

## Les gradients automatiques

```python local
import torch

w = torch.tensor(2.0, requires_grad=True)
y = (w * 3 - 1) ** 2
y.backward()
print(w.grad)  # tensor(30.)
```

C'est le même gradient que dans la leçon précédente, sans écrire une seule dérivée.

## Données et modèle

```python local
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

X = torch.randn(2000, 2)
y = ((X ** 2).sum(dim=1) < 1.4).long()  # 1 à l'intérieur d'un cercle

chargeur = DataLoader(TensorDataset(X[:1600], y[:1600]), batch_size=64, shuffle=True)

modele = nn.Sequential(nn.Linear(2, 32), nn.ReLU(), nn.Linear(32, 2))
critere = nn.CrossEntropyLoss()
optimiseur = torch.optim.Adam(modele.parameters(), lr=0.01)
```

- Le **chargeur** découpe les données en **lots** et les mélange.
- `CrossEntropyLoss` attend les scores bruts : n'ajoute pas de softmax avant.
- **Adam** est une descente de gradient qui adapte le pas de chaque paramètre.

## La boucle

```python local
for epoque in range(20):
    modele.train()
    for lot_X, lot_y in chargeur:
        prediction = modele(lot_X)
        perte = critere(prediction, lot_y)
        optimiseur.zero_grad()
        perte.backward()
        optimiseur.step()

    modele.eval()
    with torch.no_grad():
        exactitude = (modele(X[1600:]).argmax(dim=1) == y[1600:]).float().mean()
    print(epoque, round(exactitude.item(), 3))
```

Cinq actions par lot : prédire, mesurer, effacer les anciens gradients, calculer les nouveaux, avancer. Une **époque** est un passage complet sur les données.

## La même boucle, dans ton navigateur

Pour voir que rien n'est magique, voici la même structure en NumPy, avec des lots et une descente simple :

```python
import numpy as np

alea = np.random.default_rng(20)
X = alea.normal(size=(2000, 2))
y = ((X ** 2).sum(axis=1) < 1.4).astype(float).reshape(-1, 1)
Xe, ye, Xv, yv = X[:1600], y[:1600], X[1600:], y[1600:]

W1, b1 = alea.normal(size=(2, 32)), np.zeros(32)
W2, b2 = alea.normal(size=(32, 1)) * 0.1, np.zeros(1)

def predire(X):
    h = np.maximum(0, X @ W1 + b1)
    return h, 1 / (1 + np.exp(-(h @ W2 + b2)))

for epoque in range(20):
    ordre = alea.permutation(1600)
    for i in range(0, 1600, 64):
        lot = ordre[i:i + 64]
        h, p = predire(Xe[lot])
        d2 = (p - ye[lot]) / len(lot)
        d1 = (d2 @ W2.T) * (h > 0)
        W2 -= 0.3 * h.T @ d2; b2 -= 0.3 * d2.sum(axis=0)
        W1 -= 0.3 * Xe[lot].T @ d1; b1 -= 0.3 * d1.sum(axis=0)
    if epoque % 5 == 4:
        print('époque', epoque + 1, '| exactitude', ((predire(Xv)[1] > 0.5) == yv).mean().round(3))
```

```text
époque 5 | exactitude 0.96
époque 10 | exactitude 0.965
époque 15 | exactitude 0.968
époque 20 | exactitude 0.975
```

## Les oublis classiques

- `zero_grad()` absent : les gradients s'additionnent d'un lot à l'autre.
- `eval()` absent : certaines couches, comme le dropout, continuent de se comporter comme à l'entraînement.
- Modèle sur la carte graphique et données restées sur le processeur : PyTorch s'arrête avec une erreur.

## À toi

Sur ton ordinateur, enlève `zero_grad()` et relance l'entraînement. Puis essaie un pas de 1 au lieu de 0,01. Dans les deux cas, que devient l'exactitude ?
