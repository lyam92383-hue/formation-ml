# Projet final : ton modèle, de bout en bout

## Le but

Réunir tout ce que tu as appris dans un seul projet, propre et montrable. Voici un exemple complet et court. Ensuite, tu referas le parcours avec **ton** sujet.

## 1. La décision

Un service de santé suit des patients diabétiques. Il veut savoir chez qui la maladie risque de progresser le plus dans l'année, pour proposer un suivi rapproché. Les données viennent d'une étude réelle, fournie avec scikit-learn : 442 patients, 10 mesures.

La décision fixe tout le reste : on prédit un score de progression, et une erreur se lit dans l'unité de ce score. C'est un exercice, pas un outil médical.

```python
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True, as_frame=True, scaled=False)
X_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
print(X_reste.shape, X_test.shape)
print(X_reste.isna().sum().sum(), 'valeur manquante')
print('score de progression : de', y_reste.min(), 'à', y_reste.max(), '| médiane', y_reste.median())
```

```text
(353, 10) (89, 10)
0 valeur manquante
score de progression : de 25.0 à 346.0 | médiane 139.0
```

Le test est mis de côté tout de suite. On n'y touche plus avant l'étape 4.

## 2. La référence

```python
from sklearn.dummy import DummyRegressor
from sklearn.model_selection import cross_val_score

def erreur(modele):
    s = -cross_val_score(modele, X_reste, y_reste, cv=5, scoring='neg_mean_absolute_error')
    return f'{s.mean():.1f} ± {s.std():.1f}'

print('toujours la médiane :', erreur(DummyRegressor(strategy='median')))
```

```text
toujours la médiane : 66.7 ± 3.3
```

## 3. Comparer peu de modèles, proprement

```python
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import RidgeCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

candidats = {
    'linéaire régularisé': make_pipeline(StandardScaler(), RidgeCV(np.logspace(-2, 3, 12))),
    'forêt': RandomForestRegressor(200, min_samples_leaf=5, random_state=0),
}
for nom, m in candidats.items():
    print(nom, ':', erreur(m))
```

```text
linéaire régularisé : 44.1 ± 1.6
forêt : 45.6 ± 2.2
```

Les deux battent la référence. Quand ils sont proches, on garde le modèle linéaire : plus simple, plus rapide, plus facile à expliquer.

## 4. Le test, une fois

```python
from sklearn.metrics import mean_absolute_error

final = candidats['linéaire régularisé'].fit(X_reste, y_reste)
pred = final.predict(X_test)
print('erreur sur le test :', round(mean_absolute_error(y_test, pred), 1))

risque = np.argsort(-pred)[:20]
print('progression moyenne : 20 patients choisis', round(y_test.iloc[risque].mean()), '| ensemble', round(y_test.mean()))
```

```text
erreur sur le test : 46.1
progression moyenne : 20 patients choisis 198 | ensemble 154
```

La dernière ligne répond à la vraie question : les patients désignés progressent-ils plus que les autres ?

## 5. Sauvegarder avec sa fiche

```python
import json
import joblib
import sklearn

joblib.dump(final, 'progression_v1.joblib')
fiche = {
    'decision': 'proposer un suivi rapproché à 20 patients',
    'donnees': '442 patients, étude publiée en 2004',
    'reference': 'médiane',
    'erreur_test': round(mean_absolute_error(y_test, pred), 1),
    'limites': 'petite étude ancienne, un seul lieu ; ne remplace pas un avis médical',
    'surveillance': 'répartition des entrées chaque mois, erreur réelle chaque année',
    'sklearn': sklearn.__version__,
}
print(json.dumps(fiche, ensure_ascii=False, indent=2)[:160], '...')
```

```text
{
  "decision": "proposer un suivi rapproché à 20 patients",
  "donnees": "442 patients, étude publiée en 2004",
  "reference": "médiane",
  "erreur_test": 46.1 ...
```

## À toi : ton projet

Choisis une question qui t'intéresse, avec des données que tu as le droit d'utiliser. Des sources publiques : [data.gouv.fr](https://www.data.gouv.fr/), [Kaggle](https://www.kaggle.com/datasets) ou [UCI](https://archive.ics.uci.edu/).

- Écris la décision en une phrase, avant d'ouvrir le fichier.
- Regarde les données et note trois surprises.
- Mets le test de côté.
- Mesure une référence simple.
- Construis un pipeline, compare deux ou trois modèles.
- Teste une seule fois.
- Écris la fiche, limites comprises.
- Mets le tout sur GitHub, avec un README qui montre le résultat dès les premières lignes.

## Est-il montrable ?

- Quelqu'un d'autre peut-il relancer ton code avec le README ?
- Dis-tu clairement de combien tu bats la référence ?
- Les limites sont-elles écrites ?
- Aucune donnée personnelle, aucun mot de passe dans le dépôt ?

Un petit projet terminé et bien expliqué vaut mieux qu'un grand projet à moitié fait. Bravo d'être arrivé jusqu'ici.
