# Lire un graphique avant de modéliser

## Les résumés peuvent mentir

Voici deux séries de nombres qui ont la même moyenne et le même écart type :

```python
import numpy as np

a = np.array([4, 5, 5, 6, 6, 7, 7, 8])
b = np.array([6, 6, 6, 6, 6, 6, 6, 6 + 3.4641])
b = (b - b.mean()) / b.std() * a.std() + a.mean()

print(a.mean().round(2), b.mean().round(2))
print(a.std().round(2), b.std().round(2))
print(b.round(2))
```

```text
6.0 6.0
1.22 1.22
[5.54 5.54 5.54 5.54 5.54 5.54 5.54 9.24]
```

La première est étalée régulièrement. La seconde contient sept valeurs identiques et une valeur isolée. Seul un regard sur les données le montre.

## Une variable : l'histogramme

Créons 500 logements imaginaires, dont le prix dépend de la surface, avec une part de hasard :

```python
import pandas as pd
import matplotlib.pyplot as plt

alea = np.random.default_rng(0)
surface = alea.gamma(5, 13, 500) + 12
prix = 3000 * surface + 20000 + alea.normal(0, 25000, 500)
df = pd.DataFrame({'surface': surface, 'prix': prix.clip(30000)})

plt.figure(figsize=(7, 3.5))
plt.hist(df['surface'], bins=30, color='#3d5af3')
plt.xlabel('Surface en m²')
plt.ylabel('Nombre de logements')
plt.show()
```

![Histogramme des surfaces : la plupart des logements font entre 40 et 100 m², avec une longue traîne à droite](../figures/histogramme.png)

On y lit la zone habituelle, les valeurs rares et la forme. Ici, la traîne à droite signale quelques très grands logements.

## Deux variables : le nuage de points

```python
plt.figure(figsize=(7, 3.5))
plt.scatter(df['surface'], df['prix'], s=10, alpha=0.5, color='#3d5af3')
plt.xlabel('Surface en m²')
plt.ylabel('Prix en euros')
plt.show()
```

![Nuage de points : le prix monte avec la surface, à peu près en ligne droite](../figures/nuage.png)

Trois questions à se poser devant un nuage :

- **Quelle forme ?** Une droite, une courbe, plusieurs paquets ?
- **Quelle dispersion ?** Plus les points s'éloignent de la tendance, moins un modèle pourra être précis.
- **Des points étranges ?** Une erreur de saisie se voit tout de suite.

## La corrélation

```python
print(df.corr().round(2))
```

```text
         surface  prix
surface     1.00  0.96
prix        0.96  1.00
```

Elle va de −1 à 1 et mesure à quel point deux variables suivent une **droite**. Une relation en forme de U peut donc avoir une corrélation proche de 0. Et une corrélation ne dit jamais laquelle cause l'autre.

## À toi

Remplace le bruit `25000` par `90000` et relance tout. Que devient le nuage ? Et la corrélation ?
