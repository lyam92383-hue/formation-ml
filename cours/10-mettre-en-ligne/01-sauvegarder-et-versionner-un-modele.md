# Sauvegarder et versionner un modèle

## Un modèle est un fichier

L'entraînement peut durer des heures. On sauvegarde le résultat pour le réutiliser, ailleurs et plus tard, sans recommencer.

```python
import joblib
import numpy as np
from sklearn.datasets import load_wine
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_wine(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0, stratify=y)
modele = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
score = modele.score(X_test, y_test)

joblib.dump(modele, 'modele_v1.joblib')
relu = joblib.load('modele_v1.joblib')
print('mêmes réponses :', np.array_equal(modele.predict(X_test), relu.predict(X_test)))
```

```text
mêmes réponses : True
```

On sauvegarde **tout le pipeline**. Avec le classeur seul, il faudrait refaire la normalisation à la main, au risque de se tromper.

## La fiche du modèle

Dans six mois, « modele_final_v2_bon.joblib » ne te dira rien. Écris à côté ce qu'il faut pour comprendre et refaire :

```python
import hashlib
import json
import platform
from datetime import date
import sklearn

fiche = {
    'version': 1,
    'date': str(date.today()),
    'score_test': round(score, 3),
    'lignes_entrainement': len(X_train),
    'empreinte_donnees': hashlib.sha256(X.tobytes() + y.tobytes()).hexdigest()[:12],
    'python': platform.python_version(),
    'sklearn': sklearn.__version__,
}
with open('modele_v1.json', 'w') as f:
    json.dump(fiche, f, indent=2)
print(sorted(fiche))
```

```text
['date', 'empreinte_donnees', 'lignes_entrainement', 'python', 'score_test', 'sklearn', 'version']
```

L'**empreinte** change dès qu'une seule valeur change dans les données. Elle permet de vérifier que deux modèles ont bien appris sur le même fichier.

## Vérifier à l'ouverture

```python
def charger(nom):
    with open(nom + '.json') as f:
        fiche = json.load(f)
    if fiche['sklearn'] != sklearn.__version__:
        raise RuntimeError(f"Modèle créé avec scikit-learn {fiche['sklearn']}, version actuelle {sklearn.__version__}")
    return joblib.load(nom + '.joblib')

print(type(charger('modele_v1')).__name__)
```

```text
Pipeline
```

Un fichier joblib n'est garanti qu'avec la version qui l'a créé. Mieux vaut un refus clair qu'une réponse fausse.

## Attention à la sécurité

Ouvrir un fichier joblib ou pickle peut **exécuter du code**. N'ouvre jamais celui d'un inconnu. Pour échanger des modèles, des formats comme ONNX ou `skops` sont conçus pour limiter ce risque.

## Que mettre dans Git ?

- **Oui** : le code, `requirements.txt`, les fiches JSON.
- **Non** : les données personnelles et les mots de passe, jamais.
- **À part** : les gros fichiers de données et de modèles. Git LFS, DVC ou un espace de stockage s'en chargent.

Ne remplace pas un ancien modèle : crée `modele_v2`. Si le nouveau déçoit, tu pourras revenir en arrière en une minute.

## À toi

Change la valeur `X[0, 0]`, recalcule l'empreinte et compare-la à celle de la fiche.
