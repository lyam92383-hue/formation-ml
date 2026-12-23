# Installer son environnement Python

## Commencer sans rien installer

Sur le site de la formation, chaque bloc de code Python a un bouton **Exécuter**. Python tourne alors dans ton navigateur, avec NumPy, pandas, scikit-learn et matplotlib. Essaie :

```python
import sys
import numpy as np
import pandas as pd
import sklearn

print('Python', sys.version.split()[0])
print('NumPy', np.__version__)
print('pandas', pd.__version__)
print('scikit-learn', sklearn.__version__)
```

```text
Python 3.13.2
NumPy 2.2.5
pandas 2.3.3
scikit-learn 1.7.0
```

Le premier lancement télécharge Python : compte quelques dizaines de secondes. Tu peux aussi modifier le code avant de l'exécuter.

## Travailler sur ton ordinateur

Tu en auras besoin pour tes propres projets, et pour les leçons sur PyTorch et sur les API. Vérifie d'abord que Python est présent :

```bash
python3 --version
```

Il te faut une version récente, 3.10 ou plus. Sinon, installe-la depuis [python.org](https://www.python.org/downloads/).

## Un environnement par projet

Deux projets peuvent avoir besoin de versions différentes de la même bibliothèque. Un **environnement virtuel** est un dossier qui garde les bibliothèques d'un seul projet, à l'écart des autres.

```bash
mkdir mon-projet
cd mon-projet
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pandas scikit-learn matplotlib jupyterlab
```

Sous Windows, l'activation s'écrit `.venv\Scripts\activate`. Une fois l'environnement actif, son nom apparaît au début de la ligne du terminal. Il faut le réactiver à chaque nouveau terminal.

## Noter ce que tu as installé

```bash
pip freeze > requirements.txt
```

Ce fichier liste les versions exactes. Quelqu'un d'autre, ou toi dans six mois, retrouve le même environnement avec `pip install -r requirements.txt`.

## Où écrire le code

- **Un notebook**, avec `jupyter lab` : pratique pour explorer, car tu vois le résultat sous chaque bloc.
- **Un fichier `.py`** : préférable dès que le code doit être relancé ou partagé.

Un piège des notebooks : les blocs peuvent être exécutés dans le désordre. Avant de croire un résultat, relance tout depuis le début.

## À toi

Crée un environnement, installe les bibliothèques et relance le premier bloc sur ton ordinateur. Les versions affichées seront peut-être différentes de celles de ton navigateur, et ce n'est pas grave.
