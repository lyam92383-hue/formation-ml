# Précision, rappel et matrice de confusion

## L'exactitude ne suffit pas

L'exactitude est la part de bonnes réponses. Sur 1000 transactions dont 10 frauduleuses, un modèle qui répond toujours « normal » obtient 99 %, sans rien détecter. Il faut compter les erreurs par type.

## Quatre cas possibles

```python
from sklearn.metrics import confusion_matrix

vrais   = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
predits = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]

vn, fp, fn, vp = confusion_matrix(vrais, predits).ravel().tolist()
print('vrais positifs', vp, '| faux positifs', fp)
print('faux négatifs', fn, '| vrais négatifs', vn)
```

```text
vrais positifs 3 | faux positifs 1
faux négatifs 1 | vrais négatifs 5
```

- **Vrai positif** : signalé, et c'était juste.
- **Faux positif** : signalé à tort, une fausse alerte.
- **Faux négatif** : un cas manqué.
- **Vrai négatif** : ignoré, et c'était juste.

## Deux questions différentes

```python
print('précision', vp / (vp + fp))
print('rappel', vp / (vp + fn))
```

```text
précision 0.75
rappel 0.75
```

- **La précision** répond à : quand le modèle signale, a-t-il raison ?
- **Le rappel** répond à : parmi les cas à trouver, combien en a-t-il trouvés ?

Un modèle peut avoir une précision parfaite en ne signalant qu'un seul cas évident, ou un rappel parfait en signalant tout le monde. Il faut donc toujours lire les deux.

## Sur de vraies données

scikit-learn contient un jeu de mesures de tumeurs du sein, bénignes ou malignes. On choisit « maligne » comme classe à repérer.

```python
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
y = 1 - y  # 1 = maligne
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

modele = make_pipeline(StandardScaler(), LogisticRegression())
modele.fit(X_train, y_train)
pred = modele.predict(X_test)

print(confusion_matrix(y_test, pred))
print(classification_report(y_test, pred, target_names=['bénigne', 'maligne']))
```

```text
[[103   4]
 [  4  60]]
              precision    recall  f1-score   support

     bénigne       0.96      0.96      0.96       107
     maligne       0.94      0.94      0.94        64

    accuracy                           0.95       171
   macro avg       0.95      0.95      0.95       171
weighted avg       0.95      0.95      0.95       171
```

Dans la matrice, chaque ligne est une vraie classe et chaque colonne une réponse du modèle. `stratify=y` garde la même part de tumeurs malignes dans les deux groupes.

Cet exercice sert à apprendre à lire des chiffres. Il ne permet pas de poser un diagnostic.

## Le score F1

Le **F1** résume précision et rappel en un nombre, qui reste bas si l'un des deux est bas. Il est pratique pour comparer des modèles, mais il suppose que les deux types d'erreurs comptent autant. C'est rarement le cas, et c'est le sujet de la leçon suivante.

## À toi

Dans le rapport, retrouve le rappel de la classe « maligne » à partir de la matrice de confusion. Quel nombre de la matrice voudrais-tu voir tomber à zéro en premier ?
