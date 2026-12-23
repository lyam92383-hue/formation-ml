# Construire un arbre de décision

## Une suite de questions

Un arbre de décision pose des questions simples, l'une après l'autre : « Ancienneté inférieure à 6 mois ? », puis « Plus de 3 appels ? ». À la fin, il donne la réponse la plus fréquente parmi les exemples arrivés au même endroit.

## Mesurer le mélange

Une bonne question sépare les classes. Pour la choisir, on mesure le mélange d'un groupe avec l'**impureté de Gini** : 0 quand tout le monde a la même étiquette, 0,5 quand deux classes sont à égalité.

```python
def gini(etiquettes):
    n = len(etiquettes)
    return 1 - sum((etiquettes.count(c) / n) ** 2 for c in set(etiquettes))

print(gini([1, 1, 1, 1]), gini([1, 1, 0, 0]), gini([1, 0, 0, 0]))
```

```text
0.0 0.5 0.375
```

## Trouver la meilleure question

Des clients avec leur ancienneté en mois, et s'ils sont partis :

```python
clients = [(2, 1), (3, 1), (5, 1), (8, 0), (9, 1), (14, 0), (20, 0), (30, 0)]

def qualite(seuil):
    gauche = [y for x, y in clients if x <= seuil]
    droite = [y for x, y in clients if x > seuil]
    n = len(clients)
    return len(gauche) / n * gini(gauche) + len(droite) / n * gini(droite)

for seuil in (2, 3, 5, 8, 9, 14, 20):
    print(f'ancienneté <= {seuil:<3} impureté restante {qualite(seuil):.3f}')
```

```text
ancienneté <= 2   impureté restante 0.429
ancienneté <= 3   impureté restante 0.333
ancienneté <= 5   impureté restante 0.200
ancienneté <= 8   impureté restante 0.375
ancienneté <= 9   impureté restante 0.200
ancienneté <= 14  impureté restante 0.333
ancienneté <= 20  impureté restante 0.429
```

Deux seuils sont à égalité, 5 et 9 mois. L'arbre en garde un.

En général, il essaie tous les seuils de toutes les variables, choisit le meilleur, puis recommence dans chaque groupe. C'est tout l'algorithme.

## Avec scikit-learn

```python
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text

iris = load_iris()
noms = ['long. sépale', 'larg. sépale', 'long. pétale', 'larg. pétale']
arbre = DecisionTreeClassifier(max_depth=2, random_state=0).fit(iris.data, iris.target)
print(export_text(arbre, feature_names=noms))
```

```text
|--- larg. pétale <= 0.80
|   |--- class: 0
|--- larg. pétale >  0.80
|   |--- larg. pétale <= 1.75
|   |   |--- class: 1
|   |--- larg. pétale >  1.75
|   |   |--- class: 2
```

Ces 150 fleurs appartiennent à trois espèces. Deux questions sur les pétales suffisent à bien les séparer. On peut lire et critiquer chaque décision : c'est la grande force des arbres.

## Ce qu'un arbre fait bien, et moins bien

- Pas besoin de normaliser : seul l'ordre des valeurs compte.
- Il trouve seul des règles comme « l'étage aide, mais seulement avec ascenseur ».
- Il découpe en marches d'escalier : une simple droite lui demande beaucoup de questions.
- Il est instable : quelques lignes en plus peuvent donner un arbre très différent.

## Limiter sa croissance

`max_depth` limite le nombre de questions successives. `min_samples_leaf` impose un nombre minimum d'exemples à chaque arrivée. Sans limite, l'arbre apprend ses exemples par cœur.

## À toi

Entraîne l'arbre avec `max_depth=4` et relis ses règles. À partir de quel moment les questions te semblent-elles trop précises pour être vraies en général ?
