# Une droite, une erreur, une descente de gradient

## Descendre la pente

Dans la leçon précédente, tu as cherché `a` et `b` à la main. La descente de gradient fait la même chose avec méthode : elle regarde dans quel sens l'erreur diminue, fait un petit pas dans ce sens, et recommence.

## Dans quel sens tourner les réglages

Pour l'erreur quadratique moyenne, les dérivées sont courtes :

```python
trajets = [(2, 9), (5, 18), (10, 33)]
n = len(trajets)

def gradient(a, b):
    da = sum(2 * (a * d + b - m) * d for d, m in trajets) / n
    db = sum(2 * (a * d + b - m) for d, m in trajets) / n
    return da, db
```

Si `da` est positif, augmenter `a` augmente l'erreur : il faut donc le diminuer. C'est pour cela qu'on **soustrait** le gradient.

## La boucle d'entraînement

```python
a, b = 0.0, 0.0
pas = 0.01

for etape in range(5000):
    da, db = gradient(a, b)
    a -= pas * da
    b -= pas * db

print(round(a, 2), round(b, 2))   # 3.0 3.0
```

```text
3.0 3.0
```

Ces quelques lignes sont le cœur du machine learning. PyTorch et scikit-learn font la même chose, plus vite et avec plus de réglages.

## Le pas d'apprentissage

Remplace `pas = 0.01` par `0.1` : l'erreur explose, car chaque pas dépasse le creux et atterrit plus haut de l'autre côté. Avec `0.0001`, tout fonctionne mais 5000 étapes ne suffisent plus.

## À toi

- Affiche l'erreur toutes les 500 étapes et observe à quelle vitesse elle baisse.
- Ajoute le trajet `(20, 70)`. Avec `pas = 0.01`, l'entraînement diverge. Trouve un pas qui converge.
