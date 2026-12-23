# Choisir un seuil quand les erreurs n'ont pas le même coût

## 0,5 n'a rien de sacré

`predict` répond 1 quand la probabilité atteint 0,5. C'est un réglage par défaut, pas une vérité. Si manquer une fraude coûte vingt fois plus qu'une fausse alerte, il faut alerter bien avant 50 %.

## Un détecteur de fraudes

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=6000, n_features=8, n_informative=4, weights=[0.95],
                           class_sep=0.9, random_state=0)
X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.5, random_state=0, stratify=y)

modele = LogisticRegression().fit(X_train, y_train)
proba = modele.predict_proba(X_val)[:, 1]
print('fraudes dans la validation :', y_val.sum(), 'sur', len(y_val))
```

```text
fraudes dans la validation : 160 sur 3000
```

Les données sont fabriquées, avec environ 5 % de fraudes.

## Le compromis

```python
from sklearn.metrics import precision_score, recall_score

print('seuil  précision  rappel')
for s in (0.05, 0.1, 0.2, 0.5, 0.8):
    p = (proba >= s).astype(int)
    print(f'{s:<6} {precision_score(y_val, p, zero_division=0):.2f}       {recall_score(y_val, p):.2f}')
```

```text
seuil  précision  rappel
0.05   0.10       0.64
0.1    0.23       0.51
0.2    0.49       0.29
0.5    1.00       0.06
0.8    0.00       0.00
```

Quand le seuil baisse, on trouve plus de fraudes et on déclenche plus de fausses alertes. Aucun seuil n'est le meilleur dans l'absolu.

## Mettre un prix sur les erreurs

Disons qu'une fraude manquée coûte 100 € et qu'une vérification inutile coûte 5 €. Le meilleur seuil devient un calcul :

```python
def cout(seuil):
    alerte = proba >= seuil
    manquees = ((y_val == 1) & ~alerte).sum()
    inutiles = ((y_val == 0) & alerte).sum()
    return 100 * manquees + 5 * inutiles

seuils = np.linspace(0.01, 0.99, 99)
couts = [cout(s) for s in seuils]
meilleur = seuils[int(np.argmin(couts))]

print('coût au seuil 0,5 :', cout(0.5), '€')
print('meilleur seuil :', round(meilleur, 2), '→', min(couts), '€')
```

```text
coût au seuil 0,5 : 15000 €
meilleur seuil : 0.1 → 9180 €
```

## Un repère rapide

Si les probabilités du modèle sont fiables, il est rentable d'alerter dès que la probabilité dépasse :

`coût fausse alerte / (coût fausse alerte + coût oubli)`

Ici, 5 / 105, soit environ 0,05. Le calcul sur les données peut donner un seuil un peu différent, parce que le modèle n'est pas parfait et que l'échantillon est limité.

## Où choisir le seuil ?

Sur le jeu de **validation**, jamais sur le jeu de test. Le seuil est un réglage comme un autre : si tu le choisis en regardant le test, ta note finale sera trop belle.

## À toi

Fais passer le coût d'une fausse alerte de 5 € à 50 €. Dans quel sens bouge le meilleur seuil ?
