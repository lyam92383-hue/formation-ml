# Ce que fait vraiment un modèle

## Un modèle est une fonction avec des réglages

Quand on dit qu'un modèle « apprend », il se passe quelque chose de très concret : on choisit une fonction qui contient des réglages, puis on tourne ces réglages jusqu'à ce que ses réponses collent aux exemples connus.

Prenons une fonction minuscule, qui estime la durée d'un trajet à partir de la distance :

```python
def predire(distance_km, a, b):
    return a * distance_km + b
```

`a` et `b` sont les **paramètres**. Personne ne les écrit à la main : ce sont eux que l'entraînement va trouver.

## Mesurer l'erreur

Voici trois trajets réels, en kilomètres et en minutes :

```python
trajets = [(2, 9), (5, 18), (10, 33)]

def erreur(a, b):
    ecarts = [(predire(d, a, b) - minutes) ** 2 for d, minutes in trajets]
    return sum(ecarts) / len(ecarts)

print(erreur(a=1, b=0))   # 249.0
print(erreur(a=3, b=3))   # 0.0
```

```text
249.0
0.0
```

Avec `a=1, b=0`, le modèle se trompe beaucoup. Avec `a=3, b=3`, il tombe juste sur les trois exemples. Entraîner, c'est passer du premier cas au second automatiquement.

## Les trois ingrédients

- **Des exemples** : des entrées dont on connaît la bonne réponse.
- **Une fonction à réglages** : une droite, un arbre, un réseau de neurones.
- **Une mesure d'erreur** : un nombre qui dit à quel point on se trompe.

Tout le reste de la formation consiste à changer l'un de ces trois ingrédients. Un réseau de neurones a des millions de réglages au lieu de deux, mais le principe ne bouge pas.

## À toi

Ajoute le trajet `(20, 70)` à la liste et recalcule `erreur(3, 3)`. L'erreur n'est plus nulle : la droite prévoit 63 minutes au lieu de 70. Cherche à la main un couple `a, b` qui fait mieux. Dans la leçon suivante, on laissera la machine chercher.
