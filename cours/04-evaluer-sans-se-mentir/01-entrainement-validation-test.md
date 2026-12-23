# Entraînement, validation, test

## Un modèle doit être interrogé sur du nouveau

Si tu donnes à un élève les questions de l'examen avant l'épreuve, sa note ne dit plus rien. Pour un modèle, c'est pareil : on garde des exemples qu'il n'a jamais vus.

## Trois rôles

- **Entraînement** : le modèle apprend ses paramètres dessus.
- **Validation** : tu compares des réglages et tu choisis.
- **Test** : tu mesures une seule fois, à la fin, le modèle retenu.

Pourquoi trois et pas deux ? Parce que choisir le meilleur parmi vingt essais, c'est déjà apprendre un peu du jeu qui sert à les départager.

## La preuve par le hasard

Voici des étiquettes tirées à pile ou face. Aucun modèle ne peut faire mieux que 50 % en moyenne.

```python
import numpy as np

alea = np.random.default_rng(5)
y_val = alea.integers(0, 2, 100)
y_test = alea.integers(0, 2, 100)

essais_val = alea.integers(0, 2, (200, 100))
essais_test = alea.integers(0, 2, (200, 100))

scores = (essais_val == y_val).mean(axis=1)
gagnant = scores.argmax()
print('meilleur score de validation :', scores[gagnant])
print('le même « modèle » sur le test :', (essais_test[gagnant] == y_test).mean())
```

```text
meilleur score de validation : 0.65
le même « modèle » sur le test : 0.5
```

Sur 200 modèles qui répondent au hasard, le meilleur semble bon en validation. Le test révèle qu'il ne sait rien.

## Découper en pratique

```python
from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split

X, y = load_wine(return_X_y=True)
X_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
X_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.25, random_state=0, stratify=y_reste)
print(len(X_train), len(X_val), len(X_test))
```

```text
106 36 36
```

Il s'agit de 178 vins décrits par 13 mesures chimiques. `stratify` garde les mêmes proportions de chaque type dans les trois groupes.

## Choisir, puis mesurer une fois

```python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

resultats = {}
for k in (1, 3, 5, 9, 15):
    m = make_pipeline(StandardScaler(), KNeighborsClassifier(k)).fit(X_train, y_train)
    resultats[k] = m.score(X_val, y_val)
    print(k, 'voisins :', round(resultats[k], 3))

k = max(resultats, key=resultats.get)
final = make_pipeline(StandardScaler(), KNeighborsClassifier(k)).fit(X_reste, y_reste)
print('retenu :', k, '| score de test :', round(final.score(X_test, y_test), 3))
```

```text
1 voisins : 0.944
3 voisins : 0.944
5 voisins : 0.972
9 voisins : 0.944
15 voisins : 0.944
retenu : 5 | score de test : 0.944
```

Une fois le réglage choisi, on réentraîne sur l'entraînement **et** la validation, pour profiter de tous les exemples.

## Quand le hasard ne convient pas

- **Des dates** : entraîne sur le passé, teste sur le futur. Un mélange au hasard ferait prédire hier à partir de demain.
- **Plusieurs lignes par personne** : garde toutes les lignes d'une même personne du même côté, sinon le modèle la reconnaît.

## À toi

Change `random_state=0` en `1`, puis en `2`, dans les deux découpages. Le score de test bouge-t-il beaucoup ? Avec 36 vins de test, un seul vin mal classé change le score de presque 3 points.
