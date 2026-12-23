# scikit-learn : entraîner, prédire, mesurer

## Trois méthodes pour tous les modèles

Tu as écrit une descente de gradient à la main. scikit-learn contient des dizaines de modèles prêts à l'emploi, et tous s'utilisent de la même façon :

- `fit(X, y)` entraîne ;
- `predict(X)` répond ;
- `score(X, y)` donne une note.

## Préparer X et y

`X` contient les entrées, une ligne par exemple. `y` contient les bonnes réponses. Ces trajets sont inventés : environ 3 minutes par kilomètre, plus 3 minutes, et du hasard.

```python
import numpy as np

alea = np.random.default_rng(1)
distance = alea.uniform(1, 30, 200)
minutes = 3 * distance + 3 + alea.normal(0, 5, 200)

X = distance.reshape(-1, 1)
y = minutes
print(X.shape, y.shape)
```

```text
(200, 1) (200,)
```

`reshape(-1, 1)` transforme une liste de 200 nombres en 200 lignes d'une colonne. scikit-learn l'exige, même quand il n'y a qu'une variable.

## Garder des exemples de côté

```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
print(len(X_train), len(X_test))
```

```text
150 50
```

Le modèle apprend sur 150 trajets. Les 50 autres servent à l'interroger sur ce qu'il n'a jamais vu. `random_state` fixe le tirage, pour retrouver le même découpage à chaque lancement.

## Entraîner et prédire

```python
from sklearn.linear_model import LinearRegression

modele = LinearRegression()
modele.fit(X_train, y_train)

print('pente', modele.coef_[0].round(2))
print('constante', modele.intercept_.round(2))
print('trajet de 12 km', modele.predict([[12]])[0].round(1))
```

```text
pente 2.95
constante 3.32
trajet de 12 km 38.7
```

Le modèle a retrouvé une pente proche de 3 et une constante proche de 3, malgré le bruit.

## Mesurer

```python
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

pred = modele.predict(X_test)
print('erreur absolue moyenne', round(mean_absolute_error(y_test, pred), 2))
print('racine de l\'erreur quadratique', round(root_mean_squared_error(y_test, pred), 2))
print('R²', round(r2_score(y_test, pred), 3))
```

```text
erreur absolue moyenne 3.47
racine de l'erreur quadratique 4.47
R² 0.963
```

- **L'erreur absolue moyenne** se lit dans l'unité de la réponse : ici, des minutes.
- **La racine de l'erreur quadratique** aussi, mais elle punit davantage les grosses erreurs.
- **Le R²** vaut 1 pour un modèle parfait et 0 pour un modèle qui répond toujours la moyenne. Il peut être négatif.

## À toi

Remplace l'écart type du bruit, `5`, par `15`. La pente reste-t-elle proche de 3 ? Que devient l'erreur ? Aucun modèle ne peut descendre sous le bruit des données.
