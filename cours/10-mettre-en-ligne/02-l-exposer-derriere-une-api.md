# L'exposer derrière une API

## Rendre le modèle utilisable

Un site ou une application ne peut pas ouvrir ton notebook. Une **API** est un programme qui attend des questions sur le réseau et renvoie des réponses. On lui envoie une surface, elle répond un prix.

## Préparer un petit modèle

```python
import joblib
import numpy as np
from sklearn.linear_model import LinearRegression

alea = np.random.default_rng(21)
surface = alea.uniform(15, 150, 300).reshape(-1, 1)
prix = 3000 * surface[:, 0] + 20000 + alea.normal(0, 15000, 300)
modele = LinearRegression().fit(surface, prix)
joblib.dump(modele, 'modele_v1.joblib')
print(modele.predict([[50]]).round(-2))
```

```text
[171900.]
```

## Vérifier les entrées d'abord

Le modèle répond toujours, même à une question absurde :

```python
print('surface −20 :', modele.predict([[-20]])[0].round())
print('surface 9000 :', modele.predict([[9000]])[0].round())

def predire(donnees):
    s = donnees.get('surface')
    if isinstance(s, bool) or not isinstance(s, (int, float)):
        return 422, 'surface doit être un nombre'
    if not 10 <= s <= 200:
        return 422, 'surface doit être comprise entre 10 et 200 m²'
    return 200, {'prix': round(float(modele.predict([[s]])[0]))}

for essai in ({'surface': 50}, {'surface': -20}, {'surface': 'grande'}, {}):
    print(essai, '→', predire(essai))
```

```text
surface −20 : -38519.0
surface 9000 : 27072928.0
{'surface': 50} → (200, {'prix': 171880})
{'surface': -20} → (422, 'surface doit être comprise entre 10 et 200 m²')
{'surface': 'grande'} → (422, 'surface doit être un nombre')
{} → (422, 'surface doit être un nombre')
```

Les limites viennent des données d'entraînement : au-delà, le modèle extrapole à l'aveugle. Un refus clair vaut mieux qu'un prix faux.

## La vraie API, avec FastAPI

À lancer sur ton ordinateur, après `pip install "fastapi[standard]" joblib scikit-learn`. Enregistre ce code dans `main.py`, à côté du fichier du modèle.

```python local
import joblib
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()
modele = joblib.load('modele_v1.joblib')  # une seule fois, au démarrage

class Logement(BaseModel):
    surface: float = Field(ge=10, le=200)

@app.get('/sante')
def sante():
    return {'etat': 'ok', 'version': 1}

@app.post('/predire')
def predire(l: Logement):
    prix = modele.predict([[l.surface]])[0]
    return {'prix': round(float(prix)), 'version': 1}
```

FastAPI refuse tout seul les entrées qui ne respectent pas `Logement`. Renvoyer la version du modèle aide à comprendre, plus tard, d'où venait une réponse.

## La lancer et l'interroger

```bash
fastapi dev main.py
```

Puis, dans un autre terminal :

```bash
curl -X POST http://127.0.0.1:8000/predire -H "Content-Type: application/json" -d '{"surface": 50}'
```

Ouvre aussi `http://127.0.0.1:8000/docs` : FastAPI y génère une page pour essayer chaque route.

## Avant de l'ouvrir au monde

- **Protéger** : une clé d'accès, une limite du nombre d'appels, une connexion chiffrée.
- **Noter** : garder les entrées, la réponse et la version, sans données personnelles inutiles.
- **Emballer** : un conteneur Docker fige Python et les bibliothèques.
- **Tester** : une entrée normale, une limite, une entrée absurde, à chaque changement.

Et demande-toi si une API est nécessaire. Pour une liste de clients à appeler chaque lundi, un script lancé une fois par semaine suffit.

## À toi

Ajoute à la fonction `predire` une entrée `quartier`, qui doit faire partie d'une liste connue. Que réponds-tu si elle manque ?
