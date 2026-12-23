# Régression logistique et frontière de décision

## De la droite à la probabilité

Pour répondre par oui ou non, une droite ne convient pas : elle peut annoncer −3 ou 12. La régression logistique calcule la même somme pondérée, puis l'écrase entre 0 et 1 avec la **sigmoïde**.

```python
import numpy as np

def sigmoide(z):
    return 1 / (1 + np.exp(-z))

for z in (-5, -1, 0, 1, 5):
    print(z, sigmoide(z).round(3))
```

```text
-5 0.007
-1 0.269
0 0.5
1 0.731
5 0.993
```

Le résultat se lit comme une probabilité. À 0,5, le modèle hésite. C'est là que passe la frontière.

## Un exemple

Des étudiants imaginaires, avec leurs heures de révision et de sommeil, et leur résultat à l'examen :

```python
from sklearn.linear_model import LogisticRegression

alea = np.random.default_rng(4)
n = 300
revision = alea.uniform(0, 20, n)
sommeil = alea.uniform(4, 9, n)
z = 0.5 * revision + 0.9 * sommeil - 10.5
reussi = (alea.random(n) < sigmoide(z)).astype(int)

X = np.column_stack([revision, sommeil])
modele = LogisticRegression().fit(X, reussi)
print('coefficients', modele.coef_[0].round(2), 'constante', modele.intercept_[0].round(2))
print('bien classés', round(modele.score(X, reussi), 3))
```

```text
coefficients [0.48 0.84] constante -9.89
bien classés 0.87
```

Ici, on note le modèle sur ses propres exemples, seulement pour découvrir l'outil.

## Classe ou probabilité ?

```python
eleves = [[4, 8], [10, 6], [18, 7]]
print(modele.predict(eleves))
print(modele.predict_proba(eleves)[:, 1].round(2))
```

```text
[0 0 1]
[0.22 0.48 0.99]
```

`predict` donne une réponse sèche. `predict_proba` donne une colonne par classe : la seconde est la probabilité de réussir. Garde la probabilité quand tu peux, elle dit si le modèle est sûr de lui.

## Voir la frontière

La frontière est l'ensemble des points où la somme vaut 0. Avec deux variables, c'est une droite.

```python
import matplotlib.pyplot as plt

a, b = modele.coef_[0]
c = modele.intercept_[0]
x = np.linspace(0, 20, 50)

plt.figure(figsize=(7, 4))
plt.scatter(revision, sommeil, c=np.where(reussi == 1, '#3d5af3', '#e08a1e'), s=14)
plt.plot(x, -(a * x + c) / b, color='black')
plt.ylim(4, 9)
plt.xlabel('Heures de révision')
plt.ylabel('Heures de sommeil')
plt.show()
```

![Nuage de points bleus et orange séparé par une droite descendante, avec quelques points du mauvais côté](../figures/frontiere.png)

Quelques points sont du mauvais côté. C'est normal : le hasard fait partie de l'exemple.

## Quelle erreur est minimisée ?

L'entraînement utilise la **perte logistique**. Elle punit surtout la confiance mal placée :

```python
def perte(p, vrai):
    return -np.log(p if vrai else 1 - p)

print(perte(0.9, 1).round(2), perte(0.5, 1).round(2), perte(0.01, 1).round(2))
```

```text
0.11 0.69 4.61
```

Annoncer 1 % pour un événement qui se produit coûte bien plus cher que d'hésiter.

## À toi

Quelle combinaison de révision et de sommeil donne exactement 50 % ? Vérifie avec `predict_proba` un point que tu lis sur la droite noire.
