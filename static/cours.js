// Fichier fabriqué par construire.py : modifie plutôt cours/ et source/.
const COURS = {
 "modules": [
  {
   "titre": "Les bases qui servent vraiment",
   "resume": "Comprendre ce qu'est un modèle et préparer ses outils.",
   "lecons": [
    {
     "id": "ce-que-fait-vraiment-un-modele",
     "titre": "Ce que fait vraiment un modèle",
     "minutes": 12,
     "fichier": "cours/01-les-bases-qui-servent-vraiment/01-ce-que-fait-vraiment-un-modele.md",
     "texte": "## Un modèle est une fonction avec des réglages\n\nQuand on dit qu'un modèle « apprend », il se passe quelque chose de très concret : on choisit une fonction qui contient des réglages, puis on tourne ces réglages jusqu'à ce que ses réponses collent aux exemples connus.\n\nPrenons une fonction minuscule, qui estime la durée d'un trajet à partir de la distance :\n\n```python\ndef predire(distance_km, a, b):\n    return a * distance_km + b\n```\n\n`a` et `b` sont les **paramètres**. Personne ne les écrit à la main : ce sont eux que l'entraînement va trouver.\n\n## Mesurer l'erreur\n\nVoici trois trajets réels, en kilomètres et en minutes :\n\n```python\ntrajets = [(2, 9), (5, 18), (10, 33)]\n\ndef erreur(a, b):\n    ecarts = [(predire(d, a, b) - minutes) ** 2 for d, minutes in trajets]\n    return sum(ecarts) / len(ecarts)\n\nprint(erreur(a=1, b=0))   # 249.0\nprint(erreur(a=3, b=3))   # 0.0\n```\n\n```text\n249.0\n0.0\n```\n\nAvec `a=1, b=0`, le modèle se trompe beaucoup. Avec `a=3, b=3`, il tombe juste sur les trois exemples. Entraîner, c'est passer du premier cas au second automatiquement.\n\n## Les trois ingrédients\n\n- **Des exemples** : des entrées dont on connaît la bonne réponse.\n- **Une fonction à réglages** : une droite, un arbre, un réseau de neurones.\n- **Une mesure d'erreur** : un nombre qui dit à quel point on se trompe.\n\nTout le reste de la formation consiste à changer l'un de ces trois ingrédients. Un réseau de neurones a des millions de réglages au lieu de deux, mais le principe ne bouge pas.\n\n## À toi\n\nAjoute le trajet `(20, 70)` à la liste et recalcule `erreur(3, 3)`. L'erreur n'est plus nulle : la droite prévoit 63 minutes au lieu de 70. Cherche à la main un couple `a, b` qui fait mieux. Dans la leçon suivante, on laissera la machine chercher.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Que trouve l'entraînement d'un modèle ?",
       "choix": [
        "Les données",
        "Les paramètres",
        "La mesure d'erreur"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Les données et la mesure d'erreur sont choisies par toi. L'entraînement cherche les **paramètres**, comme `a` et `b` dans la droite."
      },
      {
       "genre": "nombre",
       "enonce": "Le modèle `3 * distance + 3` prédit la durée d'un trajet de 20 km. Quelle durée annonce-t-il, en minutes ?",
       "choix": [],
       "reponse": 63,
       "tolerance": 0,
       "corrige": "3 × 20 + 3 = 63 minutes."
      },
      {
       "genre": "code",
       "enonce": "Écris une fonction qui calcule l'erreur absolue moyenne d'une droite : la moyenne des écarts, sans signe et sans carré. Teste-la avec `a=1, b=0`.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ntrajets = [(2, 9), (5, 18), (10, 33)]\n\ndef erreur_absolue(a, b):\n    return sum(abs(a * d + b - m) for d, m in trajets) / len(trajets)\n\nprint(round(erreur_absolue(1, 0), 2))  # 14.33\n```\nLes écarts sont 7, 13 et 23. Contrairement à l'erreur au carré, celle-ci ne donne pas un poids énorme aux grosses erreurs."
      }
     ],
     "videos": [
      {
       "titre": "Comment développer votre premier programme d’intelligence artificielle ?",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=89Fo1aaqju0"
      }
     ]
    },
    {
     "id": "installer-son-environnement-python",
     "titre": "Installer son environnement Python",
     "minutes": 10,
     "fichier": "cours/01-les-bases-qui-servent-vraiment/02-installer-son-environnement-python.md",
     "texte": "## Commencer sans rien installer\n\nSur le site de la formation, chaque bloc de code Python a un bouton **Exécuter**. Python tourne alors dans ton navigateur, avec NumPy, pandas, scikit-learn et matplotlib. Essaie :\n\n```python\nimport sys\nimport numpy as np\nimport pandas as pd\nimport sklearn\n\nprint('Python', sys.version.split()[0])\nprint('NumPy', np.__version__)\nprint('pandas', pd.__version__)\nprint('scikit-learn', sklearn.__version__)\n```\n\n```text\nPython 3.13.2\nNumPy 2.2.5\npandas 2.3.3\nscikit-learn 1.7.0\n```\n\nLe premier lancement télécharge Python : compte quelques dizaines de secondes. Tu peux aussi modifier le code avant de l'exécuter.\n\n## Travailler sur ton ordinateur\n\nTu en auras besoin pour tes propres projets, et pour les leçons sur PyTorch et sur les API. Vérifie d'abord que Python est présent :\n\n```bash\npython3 --version\n```\n\nIl te faut une version récente, 3.10 ou plus. Sinon, installe-la depuis [python.org](https://www.python.org/downloads/).\n\n## Un environnement par projet\n\nDeux projets peuvent avoir besoin de versions différentes de la même bibliothèque. Un **environnement virtuel** est un dossier qui garde les bibliothèques d'un seul projet, à l'écart des autres.\n\n```bash\nmkdir mon-projet\ncd mon-projet\npython3 -m venv .venv\nsource .venv/bin/activate\npip install numpy pandas scikit-learn matplotlib jupyterlab\n```\n\nSous Windows, l'activation s'écrit `.venv\\Scripts\\activate`. Une fois l'environnement actif, son nom apparaît au début de la ligne du terminal. Il faut le réactiver à chaque nouveau terminal.\n\n## Noter ce que tu as installé\n\n```bash\npip freeze > requirements.txt\n```\n\nCe fichier liste les versions exactes. Quelqu'un d'autre, ou toi dans six mois, retrouve le même environnement avec `pip install -r requirements.txt`.\n\n## Où écrire le code\n\n- **Un notebook**, avec `jupyter lab` : pratique pour explorer, car tu vois le résultat sous chaque bloc.\n- **Un fichier `.py`** : préférable dès que le code doit être relancé ou partagé.\n\nUn piège des notebooks : les blocs peuvent être exécutés dans le désordre. Avant de croire un résultat, relance tout depuis le début.\n\n## À toi\n\nCrée un environnement, installe les bibliothèques et relance le premier bloc sur ton ordinateur. Les versions affichées seront peut-être différentes de celles de ton navigateur, et ce n'est pas grave.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "À quoi sert un environnement virtuel ?",
       "choix": [
        "À accélérer Python",
        "À isoler les bibliothèques de chaque projet",
        "À exécuter du code sans ordinateur"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Chaque projet garde ses propres versions. Mettre à jour une bibliothèque pour l'un ne casse pas l'autre."
      },
      {
       "genre": "qcm",
       "enonce": "Quel fichier permet à quelqu'un d'autre de réinstaller les mêmes bibliothèques ?",
       "choix": [
        "requirements.txt",
        "README.md",
        "main.py"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "On l'installe avec `pip install -r requirements.txt`."
      },
      {
       "genre": "code",
       "enonce": "Écris les commandes qui créent un environnement `.venv`, l'activent sur Mac ou Linux, puis installent NumPy, pandas et scikit-learn.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```bash\npython3 -m venv .venv\nsource .venv/bin/activate\npip install numpy pandas scikit-learn\n```\nSous Windows, l'activation s'écrit `.venv\\Scripts\\activate`. Le paquet s'appelle `scikit-learn`, mais on l'importe avec `import sklearn`."
      }
     ],
     "videos": [
      {
       "titre": "FORMATION PYTHON MACHINE LEARNING (2020) (1/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=82KLS2C_gNQ"
      }
     ]
    },
    {
     "id": "numpy-et-pandas-manipuler-un-jeu-de-donnees",
     "titre": "NumPy et pandas : manipuler un jeu de données",
     "minutes": 28,
     "fichier": "cours/01-les-bases-qui-servent-vraiment/03-numpy-et-pandas-manipuler-un-jeu-de-donnees.md",
     "texte": "## Deux outils, deux rôles\n\n**NumPy** calcule vite sur des tableaux de nombres. **pandas** ajoute des noms de colonnes, des dates et du texte, comme dans un tableur. Les modèles, eux, reçoivent des tableaux de nombres.\n\n## NumPy : calculer sans boucle\n\n```python\nimport numpy as np\n\nsurfaces = np.array([25, 40, 60, 80])\nprix = np.array([110000, 150000, 210000, 260000])\n\nprint(prix / surfaces)\nprint(surfaces.mean(), surfaces.max())\nprint(prix[surfaces > 50])\n```\n\n```text\n[4400. 3750. 3500. 3250.]\n51.25 80\n[210000 260000]\n```\n\nL'opération s'applique à toutes les cases d'un coup. La dernière ligne garde seulement les prix des logements de plus de 50 m².\n\n## La forme d'un tableau\n\nEn machine learning, on range les données ainsi : une ligne par exemple, une colonne par variable. La **forme** donne ces deux nombres.\n\n```python\nX = np.array([[25, 1], [40, 2], [60, 3], [80, 4]])\n\nprint(X.shape)\nprint(X[:, 0])\nprint(X.mean(axis=0))\n```\n\n```text\n(4, 2)\n[25 40 60 80]\n[51.25  2.5 ]\n```\n\n`X[:, 0]` veut dire « toutes les lignes, colonne 0 ». `axis=0` calcule la moyenne de chaque colonne. Beaucoup d'erreurs viennent d'une forme inattendue : affiche-la souvent.\n\n## pandas : un tableau avec des noms\n\nCes logements sont inventés pour l'exemple :\n\n```python\nimport pandas as pd\n\ndf = pd.DataFrame({\n    'ville': ['Lyon', 'Lille', 'Lyon', 'Nantes', 'Lille', 'Nantes'],\n    'surface': [40, 55, 70, 38, 90, 62],\n    'prix': [190000, 165000, 320000, 150000, 255000, 235000],\n})\n\nprint(df.head(3))\nprint(df.shape)\n```\n\n```text\n   ville  surface    prix\n0   Lyon       40  190000\n1  Lille       55  165000\n2   Lyon       70  320000\n(6, 3)\n```\n\n## Les gestes que tu feras tout le temps\n\n```python\ndf['prix_m2'] = df['prix'] / df['surface']\n\ngrands = df[df['surface'] > 50]\nprint(grands[['ville', 'surface']])\n\nprint(df.groupby('ville')['prix_m2'].mean().round())\n```\n\n```text\n    ville  surface\n1   Lille       55\n2    Lyon       70\n4   Lille       90\n5  Nantes       62\nville\nLille     2917.0\nLyon      4661.0\nNantes    3869.0\nName: prix_m2, dtype: float64\n```\n\nDans l'ordre : créer une colonne, filtrer des lignes, choisir des colonnes, résumer par groupe.\n\n## Faire connaissance avec un fichier\n\nAvec un vrai fichier, on commence par `df = pd.read_csv('logements.csv')`, puis toujours par les mêmes questions :\n\n```python\nprint(df.dtypes)\nprint(df.isna().sum())\nprint(df['prix'].describe().round())\n```\n\n```text\nville       object\nsurface      int64\nprix         int64\nprix_m2    float64\ndtype: object\nville      0\nsurface    0\nprix       0\nprix_m2    0\ndtype: int64\ncount         6.0\nmean     219167.0\nstd       63672.0\nmin      150000.0\n25%      171250.0\n50%      212500.0\n75%      250000.0\nmax      320000.0\nName: prix, dtype: float64\n```\n\n- Quel est le type de chaque colonne ? Un prix lu comme du texte cache souvent un symbole ou une virgule.\n- Où manque-t-il des valeurs ?\n- Le minimum et le maximum sont-ils possibles ?\n\n## À toi\n\nAjoute une ligne pour un logement de 45 m² à Lyon, vendu 205000 €. Quel est maintenant le prix moyen au m² dans cette ville ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Un tableau NumPy a pour forme `(120, 4)`. Combien de valeurs contient-il ?",
       "choix": [],
       "reponse": 480,
       "tolerance": 0,
       "corrige": "120 lignes × 4 colonnes = 480 valeurs."
      },
      {
       "genre": "qcm",
       "enonce": "Que renvoie `df[df['prix'] > 100]` ?",
       "choix": [
        "La colonne prix",
        "Les lignes dont le prix dépasse 100",
        "Le nombre de prix au-dessus de 100"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "`df['prix'] > 100` donne une série de vrai et de faux. Placée entre crochets, elle ne garde que les lignes à vrai."
      },
      {
       "genre": "code",
       "enonce": "Dans un DataFrame `df` avec les colonnes `ville` et `prix`, calcule le prix médian par ville, du plus cher au moins cher.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nimport pandas as pd\n\ndf.groupby('ville')['prix'].median().sort_values(ascending=False)\n```\nLa médiane résiste mieux que la moyenne à un logement hors de prix."
      }
     ],
     "videos": [
      {
       "titre": "PYTHON NUMPY machine learning (10/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=NzDQTrqsxas"
      },
      {
       "titre": "PANDAS PYTHON Français - Introduction + Analyse du Titanic (17/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=zZkNOdBWgFQ"
      }
     ]
    },
    {
     "id": "lire-un-graphique-avant-de-modeliser",
     "titre": "Lire un graphique avant de modéliser",
     "minutes": 18,
     "fichier": "cours/01-les-bases-qui-servent-vraiment/04-lire-un-graphique-avant-de-modeliser.md",
     "texte": "## Les résumés peuvent mentir\n\nVoici deux séries de nombres qui ont la même moyenne et le même écart type :\n\n```python\nimport numpy as np\n\na = np.array([4, 5, 5, 6, 6, 7, 7, 8])\nb = np.array([6, 6, 6, 6, 6, 6, 6, 6 + 3.4641])\nb = (b - b.mean()) / b.std() * a.std() + a.mean()\n\nprint(a.mean().round(2), b.mean().round(2))\nprint(a.std().round(2), b.std().round(2))\nprint(b.round(2))\n```\n\n```text\n6.0 6.0\n1.22 1.22\n[5.54 5.54 5.54 5.54 5.54 5.54 5.54 9.24]\n```\n\nLa première est étalée régulièrement. La seconde contient sept valeurs identiques et une valeur isolée. Seul un regard sur les données le montre.\n\n## Une variable : l'histogramme\n\nCréons 500 logements imaginaires, dont le prix dépend de la surface, avec une part de hasard :\n\n```python\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nalea = np.random.default_rng(0)\nsurface = alea.gamma(5, 13, 500) + 12\nprix = 3000 * surface + 20000 + alea.normal(0, 25000, 500)\ndf = pd.DataFrame({'surface': surface, 'prix': prix.clip(30000)})\n\nplt.figure(figsize=(7, 3.5))\nplt.hist(df['surface'], bins=30, color='#3d5af3')\nplt.xlabel('Surface en m²')\nplt.ylabel('Nombre de logements')\nplt.show()\n```\n\n![Histogramme des surfaces : la plupart des logements font entre 40 et 100 m², avec une longue traîne à droite](../figures/histogramme.png)\n\nOn y lit la zone habituelle, les valeurs rares et la forme. Ici, la traîne à droite signale quelques très grands logements.\n\n## Deux variables : le nuage de points\n\n```python\nplt.figure(figsize=(7, 3.5))\nplt.scatter(df['surface'], df['prix'], s=10, alpha=0.5, color='#3d5af3')\nplt.xlabel('Surface en m²')\nplt.ylabel('Prix en euros')\nplt.show()\n```\n\n![Nuage de points : le prix monte avec la surface, à peu près en ligne droite](../figures/nuage.png)\n\nTrois questions à se poser devant un nuage :\n\n- **Quelle forme ?** Une droite, une courbe, plusieurs paquets ?\n- **Quelle dispersion ?** Plus les points s'éloignent de la tendance, moins un modèle pourra être précis.\n- **Des points étranges ?** Une erreur de saisie se voit tout de suite.\n\n## La corrélation\n\n```python\nprint(df.corr().round(2))\n```\n\n```text\n         surface  prix\nsurface     1.00  0.96\nprix        0.96  1.00\n```\n\nElle va de −1 à 1 et mesure à quel point deux variables suivent une **droite**. Une relation en forme de U peut donc avoir une corrélation proche de 0. Et une corrélation ne dit jamais laquelle cause l'autre.\n\n## À toi\n\nRemplace le bruit `25000` par `90000` et relance tout. Que devient le nuage ? Et la corrélation ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Quel graphique choisir pour voir le lien entre la surface et le prix de logements ?",
       "choix": [
        "Un nuage de points",
        "Un camembert",
        "Un histogramme"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Deux variables numériques se lisent sur un nuage de points. L'histogramme montre la répartition d'une seule variable."
      },
      {
       "genre": "nombre",
       "enonce": "Cinq salaires : 1800, 1900, 2000, 2100 et 12200. Quelle est la moyenne ?",
       "choix": [],
       "reponse": 4000,
       "tolerance": 0,
       "corrige": "La somme vaut 20000, donc la moyenne vaut 4000. Or quatre personnes sur cinq gagnent environ la moitié : la médiane, 2000, décrit mieux ce groupe."
      },
      {
       "genre": "code",
       "enonce": "Trace l'histogramme de la colonne `prix` d'un DataFrame `df`, avec 30 barres et un titre d'axe.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nimport matplotlib.pyplot as plt\n\nplt.hist(df['prix'], bins=30)\nplt.xlabel('Prix en euros')\nplt.ylabel('Nombre de logements')\nplt.show()\n```\nRegarde la forme avant de modéliser : une longue traîne à droite invite à passer au logarithme."
      }
     ],
     "videos": [
      {
       "titre": "MATPLOTLIB - Les Bases ! (14/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=O_OeWxpnUc0"
      },
      {
       "titre": "MATPLOTLIB - Graphiques Importants (15/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=MILtbfrMGL4"
      }
     ]
    }
   ]
  },
  {
   "titre": "Ta première régression",
   "resume": "Prédire un nombre, d'abord à la main, puis avec scikit-learn.",
   "lecons": [
    {
     "id": "une-droite-une-erreur-une-descente-de-gradient",
     "titre": "Une droite, une erreur, une descente de gradient",
     "minutes": 22,
     "fichier": "cours/02-ta-premiere-regression/01-une-droite-une-erreur-une-descente-de-gradient.md",
     "texte": "## Descendre la pente\n\nDans la leçon précédente, tu as cherché `a` et `b` à la main. La descente de gradient fait la même chose avec méthode : elle regarde dans quel sens l'erreur diminue, fait un petit pas dans ce sens, et recommence.\n\n## Dans quel sens tourner les réglages\n\nPour l'erreur quadratique moyenne, les dérivées sont courtes :\n\n```python\ntrajets = [(2, 9), (5, 18), (10, 33)]\nn = len(trajets)\n\ndef gradient(a, b):\n    da = sum(2 * (a * d + b - m) * d for d, m in trajets) / n\n    db = sum(2 * (a * d + b - m) for d, m in trajets) / n\n    return da, db\n```\n\nSi `da` est positif, augmenter `a` augmente l'erreur : il faut donc le diminuer. C'est pour cela qu'on **soustrait** le gradient.\n\n## La boucle d'entraînement\n\n```python\na, b = 0.0, 0.0\npas = 0.01\n\nfor etape in range(5000):\n    da, db = gradient(a, b)\n    a -= pas * da\n    b -= pas * db\n\nprint(round(a, 2), round(b, 2))   # 3.0 3.0\n```\n\n```text\n3.0 3.0\n```\n\nCes quelques lignes sont le cœur du machine learning. PyTorch et scikit-learn font la même chose, plus vite et avec plus de réglages.\n\n## Le pas d'apprentissage\n\nRemplace `pas = 0.01` par `0.1` : l'erreur explose, car chaque pas dépasse le creux et atterrit plus haut de l'autre côté. Avec `0.0001`, tout fonctionne mais 5000 étapes ne suffisent plus.\n\n## À toi\n\n- Affiche l'erreur toutes les 500 étapes et observe à quelle vitesse elle baisse.\n- Ajoute le trajet `(20, 70)`. Avec `pas = 0.01`, l'entraînement diverge. Trouve un pas qui converge.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Le gradient de l'erreur par rapport à `a` est positif. Que fait-on de `a` ?",
       "choix": [
        "On l'augmente",
        "On le diminue",
        "On le remet à zéro"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Un gradient positif signifie que l'erreur monte quand `a` monte. On va donc dans l'autre sens."
      },
      {
       "genre": "nombre",
       "enonce": "`a` vaut 2, son gradient vaut 5 et le pas vaut 0,1. Combien vaut `a` après une étape ?",
       "choix": [],
       "reponse": 1.5,
       "tolerance": 0.001,
       "corrige": "a − pas × gradient = 2 − 0,1 × 5 = 1,5."
      },
      {
       "genre": "code",
       "enonce": "Minimise `f(x) = (x - 4) ** 2` par descente de gradient, en partant de 0 avec un pas de 0,1 et 100 étapes.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "La dérivée est `2 * (x - 4)`.\n\n```python\nx = 0.0\nfor etape in range(100):\n    x -= 0.1 * 2 * (x - 4)\n\nprint(round(x, 3))  # 4.0\n```"
      }
     ],
     "videos": [
      {
       "titre": "LES GRADIENTS D'UN NEURONE - DEEP LEARNING (03)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=JtmzCiVKAR4"
      }
     ]
    },
    {
     "id": "scikit-learn-entrainer-predire-mesurer",
     "titre": "scikit-learn : entraîner, prédire, mesurer",
     "minutes": 20,
     "fichier": "cours/02-ta-premiere-regression/02-scikit-learn-entrainer-predire-mesurer.md",
     "texte": "## Trois méthodes pour tous les modèles\n\nTu as écrit une descente de gradient à la main. scikit-learn contient des dizaines de modèles prêts à l'emploi, et tous s'utilisent de la même façon :\n\n- `fit(X, y)` entraîne ;\n- `predict(X)` répond ;\n- `score(X, y)` donne une note.\n\n## Préparer X et y\n\n`X` contient les entrées, une ligne par exemple. `y` contient les bonnes réponses. Ces trajets sont inventés : environ 3 minutes par kilomètre, plus 3 minutes, et du hasard.\n\n```python\nimport numpy as np\n\nalea = np.random.default_rng(1)\ndistance = alea.uniform(1, 30, 200)\nminutes = 3 * distance + 3 + alea.normal(0, 5, 200)\n\nX = distance.reshape(-1, 1)\ny = minutes\nprint(X.shape, y.shape)\n```\n\n```text\n(200, 1) (200,)\n```\n\n`reshape(-1, 1)` transforme une liste de 200 nombres en 200 lignes d'une colonne. scikit-learn l'exige, même quand il n'y a qu'une variable.\n\n## Garder des exemples de côté\n\n```python\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\nprint(len(X_train), len(X_test))\n```\n\n```text\n150 50\n```\n\nLe modèle apprend sur 150 trajets. Les 50 autres servent à l'interroger sur ce qu'il n'a jamais vu. `random_state` fixe le tirage, pour retrouver le même découpage à chaque lancement.\n\n## Entraîner et prédire\n\n```python\nfrom sklearn.linear_model import LinearRegression\n\nmodele = LinearRegression()\nmodele.fit(X_train, y_train)\n\nprint('pente', modele.coef_[0].round(2))\nprint('constante', modele.intercept_.round(2))\nprint('trajet de 12 km', modele.predict([[12]])[0].round(1))\n```\n\n```text\npente 2.95\nconstante 3.32\ntrajet de 12 km 38.7\n```\n\nLe modèle a retrouvé une pente proche de 3 et une constante proche de 3, malgré le bruit.\n\n## Mesurer\n\n```python\nfrom sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score\n\npred = modele.predict(X_test)\nprint('erreur absolue moyenne', round(mean_absolute_error(y_test, pred), 2))\nprint('racine de l\\'erreur quadratique', round(root_mean_squared_error(y_test, pred), 2))\nprint('R²', round(r2_score(y_test, pred), 3))\n```\n\n```text\nerreur absolue moyenne 3.47\nracine de l'erreur quadratique 4.47\nR² 0.963\n```\n\n- **L'erreur absolue moyenne** se lit dans l'unité de la réponse : ici, des minutes.\n- **La racine de l'erreur quadratique** aussi, mais elle punit davantage les grosses erreurs.\n- **Le R²** vaut 1 pour un modèle parfait et 0 pour un modèle qui répond toujours la moyenne. Il peut être négatif.\n\n## À toi\n\nRemplace l'écart type du bruit, `5`, par `15`. La pente reste-t-elle proche de 3 ? Que devient l'erreur ? Aucun modèle ne peut descendre sous le bruit des données.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Quelle méthode entraîne un modèle scikit-learn ?",
       "choix": [
        "predict",
        "fit",
        "score"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "`fit` apprend, `predict` répond, `score` note."
      },
      {
       "genre": "nombre",
       "enonce": "Un modèle prédit 10, 12 et 20. Les vraies valeurs sont 12, 12 et 17. Quelle est l'erreur absolue moyenne ? (deux décimales)",
       "choix": [],
       "reponse": 1.67,
       "tolerance": 0.01,
       "corrige": "Les écarts sont 2, 0 et 3. Leur moyenne est 5 / 3, soit environ 1,67."
      },
      {
       "genre": "code",
       "enonce": "Entraîne une régression linéaire sur `X_train, y_train`, puis affiche son erreur absolue moyenne sur `X_test, y_test`.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\nmodele = LinearRegression().fit(X_train, y_train)\nprint(mean_absolute_error(y_test, modele.predict(X_test)))\n```\nOn mesure sur `X_test`, que le modèle n'a pas vu."
      }
     ],
     "videos": [
      {
       "titre": "PYTHON SKLEARN: KNN, LinearRegression et SUPERVISED LEARNING (20/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=P6kSc3qVph0"
      }
     ]
    },
    {
     "id": "plusieurs-variables-et-ce-que-disent-les-coefficients",
     "titre": "Plusieurs variables, et ce que disent les coefficients",
     "minutes": 18,
     "fichier": "cours/02-ta-premiere-regression/03-plusieurs-variables-et-ce-que-disent-les-coefficients.md",
     "texte": "## De la droite au plan\n\nAvec plusieurs variables, la formule s'allonge mais ne change pas : chaque variable a son coefficient, et on ajoute une constante.\n\n```python\nimport numpy as np\nimport pandas as pd\nfrom sklearn.linear_model import LinearRegression\n\nalea = np.random.default_rng(2)\nn = 400\nX = pd.DataFrame({\n    'surface': alea.uniform(20, 120, n).round(),\n    'balcon': alea.integers(0, 2, n),\n    'etage': alea.integers(0, 8, n),\n})\ny = 3000 * X['surface'] + 8000 * X['balcon'] + 1500 * X['etage'] + 20000 + alea.normal(0, 15000, n)\n\nmodele = LinearRegression().fit(X, y)\nprint(pd.Series(modele.coef_, index=X.columns).round())\nprint('constante', round(modele.intercept_))\n```\n\n```text\nsurface    3033.0\nbalcon     8381.0\netage      1806.0\ndtype: float64\nconstante 15760\n```\n\nCes logements sont inventés avec les coefficients 3000, 8000 et 1500. Le modèle ne les connaît pas, et il les retrouve à peu près.\n\n## Lire un coefficient\n\n« 3000 pour la surface » se lit ainsi : **toutes les autres variables restant égales**, un mètre carré de plus ajoute 3000 € à la prédiction. La fin de la phrase compte autant que le début.\n\n## Comparer des coefficients\n\nLe balcon a un coefficient plus grand que la surface. Est-il plus important ? Non : un balcon vaut 0 ou 1, alors que la surface va de 20 à 120. Pour comparer, on ramène chaque variable à la même échelle.\n\n```python\nfrom sklearn.preprocessing import StandardScaler\n\nX_norm = StandardScaler().fit_transform(X)\nm = LinearRegression().fit(X_norm, y)\nprint(pd.Series(m.coef_, index=X.columns).round())\n```\n\n```text\nsurface    87729.0\nbalcon      4190.0\netage       4044.0\ndtype: float64\n```\n\nChaque coefficient dit maintenant l'effet d'un écart type de la variable. La surface domine largement.\n\n## Quand deux variables disent la même chose\n\nAjoutons la surface en pieds carrés, avec une petite erreur de mesure :\n\n```python\nX2 = X.copy()\nX2['surface_pieds'] = X['surface'] * 10.76 + alea.normal(0, 3, n)\n\nm2 = LinearRegression().fit(X2, y)\nprint(pd.Series(m2.coef_, index=X2.columns).round())\nprint('R² avant', round(modele.score(X, y), 4), 'après', round(m2.score(X2, y), 4))\n```\n\n```text\nsurface          5985.0\nbalcon           8310.0\netage            1855.0\nsurface_pieds    -274.0\ndtype: float64\nR² avant 0.9714 après 0.9715\n```\n\nLe R² ne bouge presque pas, mais le coefficient de la surface a changé. Le modèle partage l'effet entre deux colonnes jumelles, de façon instable. Les prédictions restent bonnes. L'interprétation, non.\n\n## Un coefficient n'est pas une cause\n\nSi les logements avec balcon sont aussi les plus récents, et que l'année de construction n'est pas dans le tableau, le coefficient du balcon absorbe une part de l'effet de l'année. Ajouter un balcon à un vieil immeuble n'ajouterait pas ce montant.\n\n## À toi\n\nRetire la colonne `surface` de `X` et réentraîne. Que devient le R² ? Le coefficient de l'étage reste-t-il proche de 1500 ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Un modèle dit : prix = 3000 × surface + 8000 × balcon + 20000. Quel prix pour 50 m² avec balcon (balcon = 1) ?",
       "choix": [],
       "reponse": 178000,
       "tolerance": 0,
       "corrige": "3000 × 50 + 8000 + 20000 = 178000 €."
      },
      {
       "genre": "qcm",
       "enonce": "La surface en m² a pour coefficient 3000, le nombre de pièces 500. La surface est-elle forcément plus importante ?",
       "choix": [
        "Oui",
        "Non, les unités sont différentes"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Un coefficient dépend de l'unité. Pour comparer, on met d'abord les variables à la même échelle."
      },
      {
       "genre": "code",
       "enonce": "Affiche chaque coefficient d'un modèle entraîné à côté du nom de sa colonne. `X` est un DataFrame.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfor nom, coef in zip(X.columns, modele.coef_):\n    print(nom, round(coef, 1))\n\nprint('constante', round(modele.intercept_, 1))\n```\nUn coefficient se lit « toutes les autres variables restant égales »."
      }
     ],
     "videos": [
      {
       "titre": "MÉTRIQUES de RÉGRESSIONS en DATA SCIENCE (Coefficient de Détermination, Erreur Quadratique, etc... )",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=_TE9fDgtOaE"
      }
     ]
    },
    {
     "id": "projet-estimer-le-prix-d-un-appartement",
     "titre": "Projet : estimer le prix d'un appartement",
     "minutes": 35,
     "fichier": "cours/02-ta-premiere-regression/04-projet-estimer-le-prix-d-un-appartement.md",
     "texte": "## Le but\n\nTu vas construire un estimateur de prix de A à Z : une référence simple, un premier modèle, une amélioration, puis un regard sur les erreurs. Les données sont inventées, mais la démarche est celle d'un vrai projet.\n\n## Les données\n\n```python\nimport numpy as np\nimport pandas as pd\n\nalea = np.random.default_rng(3)\nn = 800\nquartiers = {'Centre': 5200, 'Gare': 3900, 'Parc': 4600, 'Zone nord': 3000}\n\ndf = pd.DataFrame({\n    'surface': alea.gamma(6, 11, n).clip(12, 180).round(),\n    'quartier': alea.choice(list(quartiers), n),\n    'etage': alea.integers(0, 9, n),\n    'ascenseur': alea.integers(0, 2, n),\n})\nprix_m2 = df['quartier'].map(quartiers)\nbonus = df['etage'] * np.where(df['ascenseur'] == 1, 60, -80)\ndf['prix'] = (df['surface'] * (prix_m2 + bonus) * alea.lognormal(0, 0.12, n)).round(-2)\n\nprint(df.head())\nprint(df['prix'].describe().round())\n```\n\n```text\n   surface   quartier  etage  ascenseur      prix\n0    133.0       Parc      0          0  548800.0\n1     74.0     Centre      7          0  421600.0\n2     51.0     Centre      8          1  295700.0\n3     23.0  Zone nord      2          1   70200.0\n4     42.0       Parc      2          1  217200.0\ncount        800.0\nmean      287999.0\nstd       137724.0\nmin        31300.0\n25%       194025.0\n50%       264200.0\n75%       359300.0\nmax      1252700.0\nName: prix, dtype: float64\n```\n\nUn détail compte : monter dans les étages augmente le prix **seulement s'il y a un ascenseur**.\n\n## Étape 1 : une référence\n\n```python\nfrom sklearn.metrics import mean_absolute_error\nfrom sklearn.model_selection import train_test_split\n\ntrain, test = train_test_split(df, test_size=0.25, random_state=0)\nmediane = train['prix'].median()\nerreur_ref = mean_absolute_error(test['prix'], np.full(len(test), mediane))\nprint('Toujours répondre la médiane :', round(erreur_ref), '€ d\\'erreur moyenne')\n```\n\n```text\nToujours répondre la médiane : 95584 € d'erreur moyenne\n```\n\nC'est le score à battre. Sans lui, tu ne peux pas dire si un modèle est bon.\n\n## Étape 2 : un modèle avec la surface seule\n\n```python\nfrom sklearn.linear_model import LinearRegression\n\nm1 = LinearRegression().fit(train[['surface']], train['prix'])\ne1 = mean_absolute_error(test['prix'], m1.predict(test[['surface']]))\nprint('Surface seule :', round(e1), '€')\n```\n\n```text\nSurface seule : 60554 €\n```\n\n## Étape 3 : ajouter le quartier\n\nUn modèle linéaire ne lit pas de texte. `get_dummies` crée une colonne de 0 et de 1 par quartier.\n\n```python\ndef preparer(d):\n    return pd.get_dummies(d[['surface', 'quartier', 'etage', 'ascenseur']], columns=['quartier'], dtype=int)\n\nm2 = LinearRegression().fit(preparer(train), train['prix'])\ne2 = mean_absolute_error(test['prix'], m2.predict(preparer(test)))\nprint('Avec le quartier :', round(e2), '€')\n```\n\n```text\nAvec le quartier : 36846 €\n```\n\n## Étape 4 : aider le modèle\n\nLe quartier change le prix **au mètre carré**, pas le prix total d'un montant fixe. On le dit au modèle en multipliant.\n\n```python\ndef preparer2(d):\n    X = preparer(d)\n    for q in quartiers:\n        X['m2_' + q] = d['surface'] * (d['quartier'] == q)\n    X['m2_etage_asc'] = d['surface'] * d['etage'] * d['ascenseur']\n    X['m2_etage_sans'] = d['surface'] * d['etage'] * (1 - d['ascenseur'])\n    return X\n\nm3 = LinearRegression().fit(preparer2(train), train['prix'])\npred = m3.predict(preparer2(test))\ne3 = mean_absolute_error(test['prix'], pred)\nprint('Avec les produits :', round(e3), '€')\n```\n\n```text\nAvec les produits : 30634 €\n```\n\nLe modèle est toujours linéaire. Ce sont les variables qui sont devenues meilleures.\n\n## Étape 5 : regarder les erreurs\n\n```python\nerreurs = pd.DataFrame({'quartier': test['quartier'], 'erreur': (test['prix'] - pred).abs(),\n                        'grand': test['surface'] > 80})\nprint(erreurs.groupby('quartier')['erreur'].mean().round())\nprint(erreurs.groupby('grand')['erreur'].mean().round())\n```\n\n```text\nquartier\nCentre       32336.0\nGare         29233.0\nParc         36176.0\nZone nord    25478.0\nName: erreur, dtype: float64\ngrand\nFalse    26176.0\nTrue     41038.0\nName: erreur, dtype: float64\n```\n\nL'erreur est plus forte sur les grands logements, car le bruit y est proportionnel au prix. Une estimation honnête annonce donc une fourchette, et pas seulement un chiffre.\n\n## Pour aller plus loin\n\n- Exprime l'erreur en pour cent du prix plutôt qu'en euros.\n- Prédis le prix au mètre carré, puis multiplie par la surface. Est-ce mieux ?\n- Refais le projet avec de vraies ventes : les « demandes de valeurs foncières » sont publiques, sur [data.gouv.fr](https://www.data.gouv.fr/).",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Avec quoi comparer ton premier modèle ?",
       "choix": [
        "Avec rien, un modèle se suffit",
        "Avec une réponse simple, comme le prix médian"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Si le modèle ne bat pas « toujours répondre la médiane », il n'a rien appris d'utile."
      },
      {
       "genre": "nombre",
       "enonce": "La référence se trompe en moyenne de 60000 €, ton modèle de 42000 €. De combien de pour cent réduit-il l'erreur ?",
       "choix": [],
       "reponse": 30,
       "tolerance": 0,
       "corrige": "(60000 − 42000) / 60000 = 0,30, soit 30 %."
      },
      {
       "genre": "code",
       "enonce": "Écris une fonction qui renvoie l'erreur absolue moyenne obtenue en répondant toujours la médiane des prix d'entraînement.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom statistics import median\n\ndef reference(prix_train, prix_test):\n    m = median(prix_train)\n    return sum(abs(p - m) for p in prix_test) / len(prix_test)\n\nprint(reference([100, 200, 300], [150, 260]))  # 55.0\n```\nLa médiane vient des données d'entraînement seulement."
      }
     ],
     "videos": [
      {
       "titre": "DATA SCIENCE ET DÉMARCHE DE TRAVAIL (26/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=1bJYEE9qgS4"
      }
     ]
    }
   ]
  },
  {
   "titre": "Classer",
   "resume": "Répondre par oui ou non, et choisir quelles erreurs on accepte.",
   "lecons": [
    {
     "id": "regression-logistique-et-frontiere-de-decision",
     "titre": "Régression logistique et frontière de décision",
     "minutes": 22,
     "fichier": "cours/03-classer/01-regression-logistique-et-frontiere-de-decision.md",
     "texte": "## De la droite à la probabilité\n\nPour répondre par oui ou non, une droite ne convient pas : elle peut annoncer −3 ou 12. La régression logistique calcule la même somme pondérée, puis l'écrase entre 0 et 1 avec la **sigmoïde**.\n\n```python\nimport numpy as np\n\ndef sigmoide(z):\n    return 1 / (1 + np.exp(-z))\n\nfor z in (-5, -1, 0, 1, 5):\n    print(z, sigmoide(z).round(3))\n```\n\n```text\n-5 0.007\n-1 0.269\n0 0.5\n1 0.731\n5 0.993\n```\n\nLe résultat se lit comme une probabilité. À 0,5, le modèle hésite. C'est là que passe la frontière.\n\n## Un exemple\n\nDes étudiants imaginaires, avec leurs heures de révision et de sommeil, et leur résultat à l'examen :\n\n```python\nfrom sklearn.linear_model import LogisticRegression\n\nalea = np.random.default_rng(4)\nn = 300\nrevision = alea.uniform(0, 20, n)\nsommeil = alea.uniform(4, 9, n)\nz = 0.5 * revision + 0.9 * sommeil - 10.5\nreussi = (alea.random(n) < sigmoide(z)).astype(int)\n\nX = np.column_stack([revision, sommeil])\nmodele = LogisticRegression().fit(X, reussi)\nprint('coefficients', modele.coef_[0].round(2), 'constante', modele.intercept_[0].round(2))\nprint('bien classés', round(modele.score(X, reussi), 3))\n```\n\n```text\ncoefficients [0.48 0.84] constante -9.89\nbien classés 0.87\n```\n\nIci, on note le modèle sur ses propres exemples, seulement pour découvrir l'outil.\n\n## Classe ou probabilité ?\n\n```python\neleves = [[4, 8], [10, 6], [18, 7]]\nprint(modele.predict(eleves))\nprint(modele.predict_proba(eleves)[:, 1].round(2))\n```\n\n```text\n[0 0 1]\n[0.22 0.48 0.99]\n```\n\n`predict` donne une réponse sèche. `predict_proba` donne une colonne par classe : la seconde est la probabilité de réussir. Garde la probabilité quand tu peux, elle dit si le modèle est sûr de lui.\n\n## Voir la frontière\n\nLa frontière est l'ensemble des points où la somme vaut 0. Avec deux variables, c'est une droite.\n\n```python\nimport matplotlib.pyplot as plt\n\na, b = modele.coef_[0]\nc = modele.intercept_[0]\nx = np.linspace(0, 20, 50)\n\nplt.figure(figsize=(7, 4))\nplt.scatter(revision, sommeil, c=np.where(reussi == 1, '#3d5af3', '#e08a1e'), s=14)\nplt.plot(x, -(a * x + c) / b, color='black')\nplt.ylim(4, 9)\nplt.xlabel('Heures de révision')\nplt.ylabel('Heures de sommeil')\nplt.show()\n```\n\n![Nuage de points bleus et orange séparé par une droite descendante, avec quelques points du mauvais côté](../figures/frontiere.png)\n\nQuelques points sont du mauvais côté. C'est normal : le hasard fait partie de l'exemple.\n\n## Quelle erreur est minimisée ?\n\nL'entraînement utilise la **perte logistique**. Elle punit surtout la confiance mal placée :\n\n```python\ndef perte(p, vrai):\n    return -np.log(p if vrai else 1 - p)\n\nprint(perte(0.9, 1).round(2), perte(0.5, 1).round(2), perte(0.01, 1).round(2))\n```\n\n```text\n0.11 0.69 4.61\n```\n\nAnnoncer 1 % pour un événement qui se produit coûte bien plus cher que d'hésiter.\n\n## À toi\n\nQuelle combinaison de révision et de sommeil donne exactement 50 % ? Vérifie avec `predict_proba` un point que tu lis sur la droite noire.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "La fonction sigmoïde vaut `1 / (1 + e^(-z))`. Combien vaut-elle pour z = 0 ?",
       "choix": [],
       "reponse": 0.5,
       "tolerance": 0.001,
       "corrige": "e⁰ = 1, donc 1 / 2 = 0,5 : le modèle hésite. C'est exactement la frontière."
      },
      {
       "genre": "qcm",
       "enonce": "Quelle forme a la frontière d'une régression logistique à deux variables ?",
       "choix": [
        "Une droite",
        "Un cercle",
        "N'importe laquelle"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Elle correspond à a·x + b·y + c = 0. Pour une frontière courbe, il faut ajouter des variables ou changer de modèle."
      },
      {
       "genre": "code",
       "enonce": "Écris la fonction sigmoïde et une fonction `classer(z)` qui renvoie 1 si la probabilité atteint 0,5.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom math import exp\n\ndef sigmoide(z):\n    return 1 / (1 + exp(-z))\n\ndef classer(z):\n    return int(sigmoide(z) >= 0.5)\n\nprint(round(sigmoide(2), 3))  # 0.881\nprint(classer(-1))  # 0\n```"
      }
     ],
     "videos": [
      {
       "titre": "LE PERCEPTRON - DEEP LEARNING (02)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=VlMm4VZ6lk4"
      }
     ]
    },
    {
     "id": "precision-rappel-et-matrice-de-confusion",
     "titre": "Précision, rappel et matrice de confusion",
     "minutes": 20,
     "fichier": "cours/03-classer/02-precision-rappel-et-matrice-de-confusion.md",
     "texte": "## L'exactitude ne suffit pas\n\nL'exactitude est la part de bonnes réponses. Sur 1000 transactions dont 10 frauduleuses, un modèle qui répond toujours « normal » obtient 99 %, sans rien détecter. Il faut compter les erreurs par type.\n\n## Quatre cas possibles\n\n```python\nfrom sklearn.metrics import confusion_matrix\n\nvrais   = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\npredits = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]\n\nvn, fp, fn, vp = confusion_matrix(vrais, predits).ravel().tolist()\nprint('vrais positifs', vp, '| faux positifs', fp)\nprint('faux négatifs', fn, '| vrais négatifs', vn)\n```\n\n```text\nvrais positifs 3 | faux positifs 1\nfaux négatifs 1 | vrais négatifs 5\n```\n\n- **Vrai positif** : signalé, et c'était juste.\n- **Faux positif** : signalé à tort, une fausse alerte.\n- **Faux négatif** : un cas manqué.\n- **Vrai négatif** : ignoré, et c'était juste.\n\n## Deux questions différentes\n\n```python\nprint('précision', vp / (vp + fp))\nprint('rappel', vp / (vp + fn))\n```\n\n```text\nprécision 0.75\nrappel 0.75\n```\n\n- **La précision** répond à : quand le modèle signale, a-t-il raison ?\n- **Le rappel** répond à : parmi les cas à trouver, combien en a-t-il trouvés ?\n\nUn modèle peut avoir une précision parfaite en ne signalant qu'un seul cas évident, ou un rappel parfait en signalant tout le monde. Il faut donc toujours lire les deux.\n\n## Sur de vraies données\n\nscikit-learn contient un jeu de mesures de tumeurs du sein, bénignes ou malignes. On choisit « maligne » comme classe à repérer.\n\n```python\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import classification_report\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nX, y = load_breast_cancer(return_X_y=True)\ny = 1 - y  # 1 = maligne\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)\n\nmodele = make_pipeline(StandardScaler(), LogisticRegression())\nmodele.fit(X_train, y_train)\npred = modele.predict(X_test)\n\nprint(confusion_matrix(y_test, pred))\nprint(classification_report(y_test, pred, target_names=['bénigne', 'maligne']))\n```\n\n```text\n[[103   4]\n [  4  60]]\n              precision    recall  f1-score   support\n\n     bénigne       0.96      0.96      0.96       107\n     maligne       0.94      0.94      0.94        64\n\n    accuracy                           0.95       171\n   macro avg       0.95      0.95      0.95       171\nweighted avg       0.95      0.95      0.95       171\n```\n\nDans la matrice, chaque ligne est une vraie classe et chaque colonne une réponse du modèle. `stratify=y` garde la même part de tumeurs malignes dans les deux groupes.\n\nCet exercice sert à apprendre à lire des chiffres. Il ne permet pas de poser un diagnostic.\n\n## Le score F1\n\nLe **F1** résume précision et rappel en un nombre, qui reste bas si l'un des deux est bas. Il est pratique pour comparer des modèles, mais il suppose que les deux types d'erreurs comptent autant. C'est rarement le cas, et c'est le sujet de la leçon suivante.\n\n## À toi\n\nDans le rapport, retrouve le rappel de la classe « maligne » à partir de la matrice de confusion. Quel nombre de la matrice voudrais-tu voir tomber à zéro en premier ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Un filtre signale 50 messages, dont 40 sont vraiment indésirables. Quelle est sa précision, en pour cent ?",
       "choix": [],
       "reponse": 80,
       "tolerance": 0,
       "corrige": "Précision = 40 / 50 = 80 %."
      },
      {
       "genre": "nombre",
       "enonce": "Il y avait 160 messages indésirables et le filtre en a trouvé 40. Quel est son rappel, en pour cent ?",
       "choix": [],
       "reponse": 25,
       "tolerance": 0,
       "corrige": "Rappel = 40 / 160 = 25 %. Ce filtre se trompe peu, mais il laisse presque tout passer."
      },
      {
       "genre": "code",
       "enonce": "À partir de deux listes `vrais` et `predits` de 0 et de 1, calcule la précision et le rappel.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef mesurer(vrais, predits):\n    vp = sum(v == p == 1 for v, p in zip(vrais, predits))\n    return vp / sum(predits), vp / sum(vrais)\n\nprint([round(x, 2) for x in mesurer([1, 1, 1, 0, 0], [1, 1, 0, 1, 0])])  # [0.67, 0.67]\n```\nEn pratique, prévois le cas où rien n'est prédit : la division par zéro est alors possible."
      }
     ],
     "videos": []
    },
    {
     "id": "choisir-un-seuil-quand-les-erreurs-n-ont-pas-le-meme-cout",
     "titre": "Choisir un seuil quand les erreurs n'ont pas le même coût",
     "minutes": 16,
     "fichier": "cours/03-classer/03-choisir-un-seuil-quand-les-erreurs-n-ont-pas-le-meme-cout.md",
     "texte": "## 0,5 n'a rien de sacré\n\n`predict` répond 1 quand la probabilité atteint 0,5. C'est un réglage par défaut, pas une vérité. Si manquer une fraude coûte vingt fois plus qu'une fausse alerte, il faut alerter bien avant 50 %.\n\n## Un détecteur de fraudes\n\n```python\nimport numpy as np\nfrom sklearn.datasets import make_classification\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\nX, y = make_classification(n_samples=6000, n_features=8, n_informative=4, weights=[0.95],\n                           class_sep=0.9, random_state=0)\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.5, random_state=0, stratify=y)\n\nmodele = LogisticRegression().fit(X_train, y_train)\nproba = modele.predict_proba(X_val)[:, 1]\nprint('fraudes dans la validation :', y_val.sum(), 'sur', len(y_val))\n```\n\n```text\nfraudes dans la validation : 160 sur 3000\n```\n\nLes données sont fabriquées, avec environ 5 % de fraudes.\n\n## Le compromis\n\n```python\nfrom sklearn.metrics import precision_score, recall_score\n\nprint('seuil  précision  rappel')\nfor s in (0.05, 0.1, 0.2, 0.5, 0.8):\n    p = (proba >= s).astype(int)\n    print(f'{s:<6} {precision_score(y_val, p, zero_division=0):.2f}       {recall_score(y_val, p):.2f}')\n```\n\n```text\nseuil  précision  rappel\n0.05   0.10       0.64\n0.1    0.23       0.51\n0.2    0.49       0.29\n0.5    1.00       0.06\n0.8    0.00       0.00\n```\n\nQuand le seuil baisse, on trouve plus de fraudes et on déclenche plus de fausses alertes. Aucun seuil n'est le meilleur dans l'absolu.\n\n## Mettre un prix sur les erreurs\n\nDisons qu'une fraude manquée coûte 100 € et qu'une vérification inutile coûte 5 €. Le meilleur seuil devient un calcul :\n\n```python\ndef cout(seuil):\n    alerte = proba >= seuil\n    manquees = ((y_val == 1) & ~alerte).sum()\n    inutiles = ((y_val == 0) & alerte).sum()\n    return 100 * manquees + 5 * inutiles\n\nseuils = np.linspace(0.01, 0.99, 99)\ncouts = [cout(s) for s in seuils]\nmeilleur = seuils[int(np.argmin(couts))]\n\nprint('coût au seuil 0,5 :', cout(0.5), '€')\nprint('meilleur seuil :', round(meilleur, 2), '→', min(couts), '€')\n```\n\n```text\ncoût au seuil 0,5 : 15000 €\nmeilleur seuil : 0.1 → 9180 €\n```\n\n## Un repère rapide\n\nSi les probabilités du modèle sont fiables, il est rentable d'alerter dès que la probabilité dépasse :\n\n`coût fausse alerte / (coût fausse alerte + coût oubli)`\n\nIci, 5 / 105, soit environ 0,05. Le calcul sur les données peut donner un seuil un peu différent, parce que le modèle n'est pas parfait et que l'échantillon est limité.\n\n## Où choisir le seuil ?\n\nSur le jeu de **validation**, jamais sur le jeu de test. Le seuil est un réglage comme un autre : si tu le choisis en regardant le test, ta note finale sera trop belle.\n\n## À toi\n\nFais passer le coût d'une fausse alerte de 5 € à 50 €. Dans quel sens bouge le meilleur seuil ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "On abaisse le seuil de 0,5 à 0,2. Que fait le rappel ?",
       "choix": [
        "Il monte ou reste égal",
        "Il baisse",
        "Il ne change jamais"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "On signale davantage de cas : on en retrouve au moins autant. En échange, la précision baisse le plus souvent."
      },
      {
       "genre": "nombre",
       "enonce": "Une fraude manquée coûte 100 €, une fausse alerte 5 €. Combien coûtent 3 fraudes manquées et 40 fausses alertes ?",
       "choix": [],
       "reponse": 500,
       "tolerance": 0,
       "corrige": "3 × 100 + 40 × 5 = 500 €."
      },
      {
       "genre": "code",
       "enonce": "Trouve, parmi 0,2, 0,5 et 0,8, le seuil le moins coûteux pour ces cas, avec 100 € par oubli et 5 € par fausse alerte.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ncas = [(0.9, 1), (0.4, 1), (0.6, 0), (0.3, 0), (0.1, 0)]  # (probabilité, vrai)\n\ndef cout(seuil):\n    oublis = sum(v == 1 and p < seuil for p, v in cas)\n    alertes = sum(v == 0 and p >= seuil for p, v in cas)\n    return 100 * oublis + 5 * alertes\n\nprint([cout(s) for s in (0.2, 0.5, 0.8)])  # [10, 105, 100]\nprint(min((0.2, 0.5, 0.8), key=cout))  # 0.2\n```"
      }
     ],
     "videos": [
      {
       "titre": "Sklearn make_scorer tutoriel : Créer vos propres métriques.",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=zPEaC_yvL_k"
      }
     ]
    },
    {
     "id": "projet-reperer-les-messages-indesirables",
     "titre": "Projet : repérer les messages indésirables",
     "minutes": 35,
     "fichier": "cours/03-classer/04-projet-reperer-les-messages-indesirables.md",
     "texte": "## Le but\n\nConstruire un filtre qui lit un message et dit s'il est indésirable. Tu vas transformer du texte en nombres, entraîner un modèle, puis régler son seuil pour ne pas cacher de messages importants.\n\n## Les messages\n\nPour un exemple qui tient dans la page, on fabrique des messages à partir de morceaux de phrases. Certains mots, comme « offre » ou « compte », apparaissent dans les deux catégories, comme dans la réalité.\n\n```python\nimport random\n\nrandom.seed(0)\ndebut_spam = ['Félicitations', 'Urgent', 'Dernière chance', 'Bonjour cher client', 'Offre exclusive']\ncorps_spam = ['vous avez gagné un téléphone', 'votre compte sera bloqué', 'recevez 500 euros gratuits',\n              'crédit immédiat sans justificatif', 'votre colis attend un paiement']\nfin_spam = ['cliquez vite ici', 'répondez maintenant', 'confirmez votre carte', 'offre valable ce soir']\n\ndebut_ok = ['Salut', 'Bonjour', 'Coucou', 'Bonjour à tous', 'Merci pour ton message']\ncorps_ok = ['la réunion est décalée à jeudi', 'je t\\'envoie le compte rendu', 'on se retrouve à la gare',\n            'le devis est en pièce jointe', 'ton colis est arrivé chez moi', 'j\\'ai vu une offre de stage']\nfin_ok = ['à demain', 'bonne journée', 'dis-moi si ça te va', 'réponds quand tu peux']\n\ndef message(a, b, c):\n    return ' '.join([random.choice(a), random.choice(b), random.choice(c)])\n\ntextes = [message(debut_spam, corps_spam, fin_spam) for _ in range(150)]\ntextes += [message(debut_ok, corps_ok, fin_ok) for _ in range(450)]\ny = [1] * 150 + [0] * 450\nprint(textes[0])\nprint(textes[-1])\n```\n\n```text\nBonjour cher client crédit immédiat sans justificatif cliquez vite ici\nMerci pour ton message je t'envoie le compte rendu à demain\n```\n\n## Du texte aux nombres\n\n`TfidfVectorizer` crée une colonne par mot. Un mot fréquent dans un message mais rare ailleurs reçoit un poids fort.\n\n```python\nfrom sklearn.feature_extraction.text import TfidfVectorizer\n\nv = TfidfVectorizer()\nM = v.fit_transform(textes[:3])\nprint(M.shape)\nprint(v.get_feature_names_out()[:8])\n```\n\n```text\n(3, 25)\n['500' 'attend' 'bonjour' 'ce' 'chance' 'cher' 'client' 'cliquez']\n```\n\n## Entraîner la chaîne complète\n\n```python\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\n\ntextes_train, textes_test, y_train, y_test = train_test_split(\n    textes, y, test_size=0.3, random_state=0, stratify=y)\n\nmodele = make_pipeline(TfidfVectorizer(), LogisticRegression())\nmodele.fit(textes_train, y_train)\nprint(confusion_matrix(y_test, modele.predict(textes_test)))\n```\n\n```text\n[[135   0]\n [  0  45]]\n```\n\nUn score parfait doit t'alerter, pas te réjouir. Ici, l'explication est simple : nos messages fabriqués se ressemblent tous. Les mêmes phrases reviennent à l'entraînement et au test.\n\n## Essayer des messages nouveaux\n\nC'est le vrai examen : des phrases que le générateur n'a jamais produites.\n\n```python\nnouveaux = [\n    'Votre carte est bloquée, confirmez maintenant',\n    'Le compte rendu de jeudi est en pièce jointe',\n    'Peux-tu confirmer ton paiement pour le cadeau commun',\n    'Gagnez un voyage gratuit ce soir',\n]\nfor t, p in zip(nouveaux, modele.predict_proba(nouveaux)[:, 1]):\n    print(round(p, 2), t)\n```\n\n```text\n0.78 Votre carte est bloquée, confirmez maintenant\n0.05 Le compte rendu de jeudi est en pièce jointe\n0.13 Peux-tu confirmer ton paiement pour le cadeau commun\n0.75 Gagnez un voyage gratuit ce soir\n```\n\nRegarde le troisième message : il est normal, mais il parle de paiement. C'est ce genre de cas qui départage un bon filtre d'un mauvais.\n\n## Comprendre ses décisions\n\n```python\nmots = modele[0].get_feature_names_out()\npoids = modele[1].coef_[0]\nordre = poids.argsort()\nprint('vers indésirable :', ', '.join(mots[ordre[-6:]]))\nprint('vers normal :', ', '.join(mots[ordre[:6]]))\n```\n\n```text\nvers indésirable : carte, cliquez, vite, ici, un, votre\nvers normal : est, demain, le, moi, la, ton\n```\n\nLis toujours cette liste. Si un mot absurde pèse lourd, tes données ont un défaut.\n\n## Choisir le seuil\n\nCacher un message important est pire que laisser passer une publicité. On exige donc une forte certitude, par exemple 0,8 au lieu de 0,5 :\n\n```python\ndef filtrer(texte, seuil=0.8):\n    p = modele.predict_proba([texte])[0, 1]\n    return 'indésirable' if p >= seuil else 'boîte de réception'\n\nfor t in nouveaux:\n    print(filtrer(t), '|', t)\n```\n\n```text\nboîte de réception | Votre carte est bloquée, confirmez maintenant\nboîte de réception | Le compte rendu de jeudi est en pièce jointe\nboîte de réception | Peux-tu confirmer ton paiement pour le cadeau commun\nboîte de réception | Gagnez un voyage gratuit ce soir\n```\n\nLes deux messages indésirables passent maintenant, de justesse. C'est le prix d'un seuil exigeant. Avec 0,7, ils seraient arrêtés, et les deux messages normaux resteraient visibles. Mais quatre messages ne suffisent pas pour choisir : il faudrait en étiqueter quelques centaines.\n\n## Pour aller plus loin\n\n- Ajoute à l'entraînement dix vrais messages, écrits par toi. Le résultat sur `nouveaux` change-t-il ?\n- Cherche un jeu de SMS réels, comme « SMS Spam Collection », et relance la même chaîne. Il est en anglais, mais le code ne change pas.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "95 % des messages sont normaux. Quelle exactitude, en pour cent, obtient un modèle qui répond toujours « normal » ?",
       "choix": [],
       "reponse": 95,
       "tolerance": 0,
       "corrige": "95 %, sans avoir trouvé un seul message indésirable. Sur des classes déséquilibrées, l'exactitude seule trompe."
      },
      {
       "genre": "qcm",
       "enonce": "Pour une boîte mail, quelle erreur est la plus gênante ?",
       "choix": [
        "Laisser passer une publicité",
        "Cacher un message important"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "On vise donc une précision élevée, quitte à laisser passer quelques publicités."
      },
      {
       "genre": "code",
       "enonce": "Construis un modèle qui transforme des textes en nombres puis les classe, en une seule chaîne scikit-learn.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\nmodele = make_pipeline(TfidfVectorizer(), LogisticRegression())\nmodele.fit(textes_train, y_train)\nmodele.predict(['Gagnez un téléphone maintenant'])\n```"
      }
     ],
     "videos": []
    }
   ]
  },
  {
   "titre": "Évaluer sans se mentir",
   "resume": "Savoir si un modèle marchera sur des données qu'il n'a jamais vues.",
   "lecons": [
    {
     "id": "entrainement-validation-test",
     "titre": "Entraînement, validation, test",
     "minutes": 16,
     "fichier": "cours/04-evaluer-sans-se-mentir/01-entrainement-validation-test.md",
     "texte": "## Un modèle doit être interrogé sur du nouveau\n\nSi tu donnes à un élève les questions de l'examen avant l'épreuve, sa note ne dit plus rien. Pour un modèle, c'est pareil : on garde des exemples qu'il n'a jamais vus.\n\n## Trois rôles\n\n- **Entraînement** : le modèle apprend ses paramètres dessus.\n- **Validation** : tu compares des réglages et tu choisis.\n- **Test** : tu mesures une seule fois, à la fin, le modèle retenu.\n\nPourquoi trois et pas deux ? Parce que choisir le meilleur parmi vingt essais, c'est déjà apprendre un peu du jeu qui sert à les départager.\n\n## La preuve par le hasard\n\nVoici des étiquettes tirées à pile ou face. Aucun modèle ne peut faire mieux que 50 % en moyenne.\n\n```python\nimport numpy as np\n\nalea = np.random.default_rng(5)\ny_val = alea.integers(0, 2, 100)\ny_test = alea.integers(0, 2, 100)\n\nessais_val = alea.integers(0, 2, (200, 100))\nessais_test = alea.integers(0, 2, (200, 100))\n\nscores = (essais_val == y_val).mean(axis=1)\ngagnant = scores.argmax()\nprint('meilleur score de validation :', scores[gagnant])\nprint('le même « modèle » sur le test :', (essais_test[gagnant] == y_test).mean())\n```\n\n```text\nmeilleur score de validation : 0.65\nle même « modèle » sur le test : 0.5\n```\n\nSur 200 modèles qui répondent au hasard, le meilleur semble bon en validation. Le test révèle qu'il ne sait rien.\n\n## Découper en pratique\n\n```python\nfrom sklearn.datasets import load_wine\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_wine(return_X_y=True)\nX_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)\nX_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.25, random_state=0, stratify=y_reste)\nprint(len(X_train), len(X_val), len(X_test))\n```\n\n```text\n106 36 36\n```\n\nIl s'agit de 178 vins décrits par 13 mesures chimiques. `stratify` garde les mêmes proportions de chaque type dans les trois groupes.\n\n## Choisir, puis mesurer une fois\n\n```python\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nresultats = {}\nfor k in (1, 3, 5, 9, 15):\n    m = make_pipeline(StandardScaler(), KNeighborsClassifier(k)).fit(X_train, y_train)\n    resultats[k] = m.score(X_val, y_val)\n    print(k, 'voisins :', round(resultats[k], 3))\n\nk = max(resultats, key=resultats.get)\nfinal = make_pipeline(StandardScaler(), KNeighborsClassifier(k)).fit(X_reste, y_reste)\nprint('retenu :', k, '| score de test :', round(final.score(X_test, y_test), 3))\n```\n\n```text\n1 voisins : 0.944\n3 voisins : 0.944\n5 voisins : 0.972\n9 voisins : 0.944\n15 voisins : 0.944\nretenu : 5 | score de test : 0.944\n```\n\nUne fois le réglage choisi, on réentraîne sur l'entraînement **et** la validation, pour profiter de tous les exemples.\n\n## Quand le hasard ne convient pas\n\n- **Des dates** : entraîne sur le passé, teste sur le futur. Un mélange au hasard ferait prédire hier à partir de demain.\n- **Plusieurs lignes par personne** : garde toutes les lignes d'une même personne du même côté, sinon le modèle la reconnaît.\n\n## À toi\n\nChange `random_state=0` en `1`, puis en `2`, dans les deux découpages. Le score de test bouge-t-il beaucoup ? Avec 36 vins de test, un seul vin mal classé change le score de presque 3 points.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Sur 1000 lignes, tu gardes 60 % pour l'entraînement et 20 % pour la validation. Combien de lignes pour le test ?",
       "choix": [],
       "reponse": 200,
       "tolerance": 0,
       "corrige": "Il reste 20 %, soit 200 lignes."
      },
      {
       "genre": "qcm",
       "enonce": "Quand utilise-t-on le jeu de test ?",
       "choix": [
        "À chaque réglage",
        "Une seule fois, à la fin",
        "Pour entraîner"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Si tu choisis tes réglages d'après le test, il ne mesure plus rien d'honnête. C'est le rôle du jeu de validation."
      },
      {
       "genre": "code",
       "enonce": "Découpe `X, y` en 60 % entraînement, 20 % validation et 20 % test avec scikit-learn.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom sklearn.model_selection import train_test_split\n\nX_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\nX_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.25, random_state=0)\n```\nLe deuxième découpage prend 25 % des 80 % restants, soit 20 % du total."
      }
     ],
     "videos": [
      {
       "titre": "PYTHON SKLEARN - MODEL SELECTION : Train_test_split, Cross Validation, GridSearchCV (21/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=w_bLGK4Pteo"
      },
      {
       "titre": "Machine Learning - Subdivision train_test_split avec Scikit-Learn",
       "auteur": "MASTER 2 SISE DATA SCIENCE",
       "url": "https://www.youtube.com/watch?v=wnx74ICo4yg"
      }
     ]
    },
    {
     "id": "voir-et-mesurer-le-surapprentissage",
     "titre": "Voir et mesurer le surapprentissage",
     "minutes": 18,
     "fichier": "cours/04-evaluer-sans-se-mentir/02-voir-et-mesurer-le-surapprentissage.md",
     "texte": "## Apprendre par cœur\n\nUn modèle **surapprend** quand il retient les détails de ses exemples, y compris le hasard, au lieu de la tendance. Il brille à l'entraînement et déçoit ensuite.\n\n## Le voir sur une courbe\n\nOn prend 15 points autour d'une courbe simple, puis on ajuste des polynômes de plus en plus souples.\n\n```python\nimport numpy as np\n\nalea = np.random.default_rng(6)\ndef vraie(x):\n    return np.sin(2 * x)\n\nx_train = np.sort(alea.uniform(0, 3, 15))\ny_tr = vraie(x_train) + alea.normal(0, 0.2, 15)\nx_nouv = np.sort(alea.uniform(0.1, 2.9, 200))\ny_nouv = vraie(x_nouv) + alea.normal(0, 0.2, 200)\n\nfor degre in (1, 3, 5, 9, 12):\n    p = np.polynomial.Polynomial.fit(x_train, y_tr, degre)\n    e_train = np.mean((p(x_train) - y_tr) ** 2)\n    e_nouv = np.mean((p(x_nouv) - y_nouv) ** 2)\n    print(f'degré {degre:<3} entraînement {e_train:.3f}   nouveau {e_nouv:.3f}')\n```\n\n```text\ndegré 1   entraînement 0.380   nouveau 0.187\ndegré 3   entraînement 0.022   nouveau 0.095\ndegré 5   entraînement 0.019   nouveau 0.081\ndegré 9   entraînement 0.005   nouveau 0.098\ndegré 12  entraînement 0.004   nouveau 0.648\n```\n\nL'erreur d'entraînement baisse toujours quand on ajoute de la souplesse. L'erreur sur des points nouveaux baisse, puis remonte.\n\n```python\nimport matplotlib.pyplot as plt\n\ngrille = np.linspace(x_train.min(), x_train.max(), 300)\nplt.figure(figsize=(7, 4))\nplt.scatter(x_train, y_tr, color='black', zorder=3, label='exemples')\nfor degre, couleur in ((1, '#e08a1e'), (5, '#3d5af3'), (12, '#c2305a')):\n    p = np.polynomial.Polynomial.fit(x_train, y_tr, degre)\n    plt.plot(grille, p(grille), color=couleur, label=f'degré {degre}')\nplt.ylim(-2, 2)\nplt.legend()\nplt.show()\n```\n\n![Trois courbes sur les mêmes points : une droite trop raide, une courbe qui suit la tendance, et une courbe de degré 12 qui oscille entre les points](../figures/surapprentissage.png)\n\nLa droite est trop simple : elle **sous-apprend**. Le degré 12 passe près de chaque point, mais fait n'importe quoi entre eux.\n\n## Lire les deux scores\n\n- **Les deux sont mauvais** : modèle trop simple ou variables insuffisantes.\n- **Bon à l'entraînement, nettement moins bon en validation** : surapprentissage.\n- **Les deux sont bons et proches** : c'est ce qu'on cherche.\n\n## Sur un arbre de décision\n\n```python\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = load_breast_cancer(return_X_y=True)\nX_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.4, random_state=0, stratify=y)\n\nlibre = DecisionTreeClassifier(random_state=0).fit(X_train, y_train)\ncourt = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)\nfor nom, m in (('sans limite', libre), ('profondeur 3', court)):\n    print(nom, '| entraînement', round(m.score(X_train, y_train), 3), '| validation', round(m.score(X_val, y_val), 3))\n```\n\n```text\nsans limite | entraînement 1.0 | validation 0.939\nprofondeur 3 | entraînement 0.974 | validation 0.921\n```\n\nSans limite, l'arbre atteint 100 % à l'entraînement : il a une règle pour chaque exemple.\n\n## Que faire ?\n\n- **Plus de données** : c'est le remède le plus sûr, quand c'est possible.\n- **Un modèle plus simple** : moins de profondeur, moins de variables.\n- **La régularisation** : on ajoute à l'erreur une pénalité sur la taille des coefficients. C'est ce que fait `Ridge`.\n- **S'arrêter plus tôt**, pour les modèles qui s'entraînent par étapes.\n\n## À toi\n\nPasse de 15 à 150 exemples dans le premier bloc. Le degré 12 surapprend-il encore autant ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Score d'entraînement 99 %, score de validation 71 %. Quel est le problème ?",
       "choix": [
        "Le modèle apprend trop peu",
        "Le modèle surapprend",
        "Tout va bien"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Il connaît ses exemples par cœur et généralise mal."
      },
      {
       "genre": "qcm",
       "enonce": "Score d'entraînement 62 %, validation 61 %. Que tenter en premier ?",
       "choix": [
        "Un modèle plus souple ou de meilleures variables",
        "Un modèle plus simple"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Les deux scores sont bas et proches : le modèle est trop limité, pas trop libre."
      },
      {
       "genre": "code",
       "enonce": "Compare les scores d'entraînement et de validation d'un arbre de décision pour des profondeurs de 1 à 10.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom sklearn.tree import DecisionTreeClassifier\n\nfor p in range(1, 11):\n    m = DecisionTreeClassifier(max_depth=p, random_state=0).fit(X_train, y_train)\n    print(p, round(m.score(X_train, y_train), 2), round(m.score(X_val, y_val), 2))\n```\nGarde la profondeur où le score de validation est le plus haut. Au-delà, seul le score d'entraînement progresse."
      }
     ],
     "videos": [
      {
       "titre": "Biais, variance et sur-apprentissage",
       "auteur": "Alexandre TL",
       "url": "https://www.youtube.com/watch?v=bhJgOrnvqp0"
      }
     ]
    },
    {
     "id": "la-validation-croisee",
     "titre": "La validation croisée",
     "minutes": 15,
     "fichier": "cours/04-evaluer-sans-se-mentir/03-la-validation-croisee.md",
     "texte": "## Un seul découpage dépend de la chance\n\nAvec peu de données, le score change selon les lignes tombées en validation. Voyons à quel point :\n\n```python\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = load_breast_cancer(return_X_y=True)\nfor graine in range(5):\n    X_tr, X_v, y_tr, y_v = train_test_split(X, y, test_size=0.2, random_state=graine)\n    m = DecisionTreeClassifier(max_depth=4, random_state=0).fit(X_tr, y_tr)\n    print('découpage', graine, ':', round(m.score(X_v, y_v), 3))\n```\n\n```text\ndécoupage 0 : 0.956\ndécoupage 1 : 0.947\ndécoupage 2 : 0.939\ndécoupage 3 : 0.912\ndécoupage 4 : 0.895\n```\n\nLe modèle et les données sont les mêmes. Seul le tirage change.\n\n## Faire tourner les rôles\n\nLa validation croisée découpe les données en `k` parties. Chacune sert une fois de validation, pendant que les autres servent à l'entraînement. On obtient `k` scores au lieu d'un.\n\n```python\nfrom sklearn.model_selection import cross_val_score\n\nmodele = DecisionTreeClassifier(max_depth=4, random_state=0)\nscores = cross_val_score(modele, X, y, cv=5)\nprint(scores.round(3))\nprint('moyenne', scores.mean().round(3), '| écart type', scores.std().round(3))\n```\n\n```text\n[0.921 0.886 0.939 0.93  0.903]\nmoyenne 0.916 | écart type 0.019\n```\n\nLa moyenne est plus fiable qu'un score isolé. L'écart type dit à quel point le résultat dépend du tirage.\n\n## Comparer deux modèles\n\n```python\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nlogistique = make_pipeline(StandardScaler(), LogisticRegression())\nfor nom, m in (('arbre', modele), ('logistique', logistique)):\n    s = cross_val_score(m, X, y, cv=5)\n    print(nom, s.mean().round(3), '±', s.std().round(3))\n```\n\n```text\narbre 0.916 ± 0.019\nlogistique 0.981 ± 0.007\n```\n\nSi l'écart entre deux modèles est plus petit que leur écart type, ne conclus pas trop vite. Garde alors le plus simple.\n\n## Chercher un réglage\n\n`GridSearchCV` essaie chaque réglage avec une validation croisée, puis réentraîne le meilleur sur toutes les données fournies.\n\n```python\nfrom sklearn.model_selection import GridSearchCV\n\nX_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)\nrecherche = GridSearchCV(DecisionTreeClassifier(random_state=0),\n                         {'max_depth': [2, 3, 4, 6, 10], 'min_samples_leaf': [1, 5, 20]}, cv=5)\nrecherche.fit(X_reste, y_reste)\nprint(recherche.best_params_)\nprint('validation croisée', round(recherche.best_score_, 3))\nprint('test', round(recherche.score(X_test, y_test), 3))\n```\n\n```text\n{'max_depth': 4, 'min_samples_leaf': 1}\nvalidation croisée 0.949\ntest 0.939\n```\n\nRemarque que le test reste dehors. La validation croisée remplace le jeu de **validation**, pas le jeu de test.\n\n## Les variantes utiles\n\n- `StratifiedKFold` garde les proportions de classes. C'est le choix par défaut pour une classification.\n- `GroupKFold` garde ensemble les lignes d'une même personne.\n- `TimeSeriesSplit` valide toujours sur des dates postérieures à l'entraînement.\n\n## À toi\n\nCompte le nombre d'entraînements lancés par la recherche : 5 profondeurs × 3 tailles de feuille × 5 parties, plus un dernier. Combien en faudrait-il avec un troisième réglage à 4 valeurs ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Avec une validation croisée en 5 parties, combien de fois le modèle est-il entraîné ?",
       "choix": [],
       "reponse": 5,
       "tolerance": 0,
       "corrige": "Une fois par partie, chacune servant à son tour de validation."
      },
      {
       "genre": "nombre",
       "enonce": "Les scores sont 0,80, 0,84, 0,78, 0,82 et 0,86. Quel est le score moyen ?",
       "choix": [],
       "reponse": 0.82,
       "tolerance": 0.001,
       "corrige": "La somme vaut 4,10, donc la moyenne 0,82."
      },
      {
       "genre": "code",
       "enonce": "Écris sans bibliothèque une fonction qui découpe `n` lignes en `k` parties et renvoie, pour chacune, les indices d'entraînement et de validation.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef decouper(n, k):\n    parties = [list(range(i, n, k)) for i in range(k)]\n    return [([j for j in range(n) if j not in p], p) for p in parties]\n\nprint(decouper(6, 3)[0])  # ([1, 2, 4, 5], [0, 3])\n```\nAvec scikit-learn : `cross_val_score(modele, X, y, cv=5)`."
      }
     ],
     "videos": [
      {
       "titre": "CROSS-VALIDATION SKLEARN PYTHON (Techniques expliquées en Français)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=VoyMOVfCSfc"
      }
     ]
    },
    {
     "id": "les-fuites-de-donnees",
     "titre": "Les fuites de données",
     "minutes": 17,
     "fichier": "cours/04-evaluer-sans-se-mentir/04-les-fuites-de-donnees.md",
     "texte": "## Trop beau pour être vrai\n\nUne **fuite** se produit quand le modèle reçoit, pendant l'entraînement, une information qu'il n'aura pas au moment de prédire. Le score est magnifique, et le modèle échoue une fois en service.\n\n## Fuite n° 1 : la réponse cachée dans une colonne\n\n```python\nimport numpy as np\nimport pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\nalea = np.random.default_rng(7)\nn = 1000\ndf = pd.DataFrame({'anciennete': alea.integers(1, 60, n), 'appels': alea.poisson(2, n)})\nz = -0.04 * df['anciennete'] + 0.4 * df['appels'] - 0.6\ndf['parti'] = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)\ndf['frais_cloture'] = np.where(df['parti'] == 1, 15, 0)\n\ndef score(colonnes):\n    a, b, ya, yb = train_test_split(df[colonnes], df['parti'], random_state=0)\n    return round(LogisticRegression(max_iter=1000).fit(a, ya).score(b, yb), 3)\n\nprint('avec les frais de clôture :', score(['anciennete', 'appels', 'frais_cloture']))\nprint('sans :', score(['anciennete', 'appels']))\n```\n\n```text\navec les frais de clôture : 1.0\nsans : 0.668\n```\n\nLes frais de clôture ne sont facturés qu'à ceux qui sont partis. La colonne contient donc la réponse. Le second score est moins flatteur, mais c'est le seul honnête.\n\n## Fuite n° 2 : préparer avant de découper\n\nIci, 2000 colonnes de pur hasard et des étiquettes à pile ou face. Il n'y a rien à apprendre : le vrai score est de 50 %. On répète l'expérience dix fois pour ne pas dépendre d'un tirage chanceux.\n\n```python\nfrom sklearn.feature_selection import SelectKBest, f_classif\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\n\navant, dedans = [], []\nfor _ in range(10):\n    X = alea.normal(size=(100, 2000))\n    y = alea.integers(0, 2, 100)\n\n    X_choisi = SelectKBest(f_classif, k=20).fit_transform(X, y)\n    avant.append(cross_val_score(LogisticRegression(), X_choisi, y, cv=5).mean())\n\n    propre = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression())\n    dedans.append(cross_val_score(propre, X, y, cv=5).mean())\n\nprint('choix des colonnes avant :', np.mean(avant).round(2))\nprint('choix dans le pipeline :', np.mean(dedans).round(2))\n```\n\n```text\nchoix des colonnes avant : 0.86\nchoix dans le pipeline : 0.53\n```\n\nDans le premier cas, on a choisi les 20 colonnes qui collaient le mieux aux réponses de **toutes** les lignes, validation comprise. Le modèle semble avoir du talent. Dans le second, il répond au hasard, ce qui est la vérité.\n\n## Fuite n° 3 : les doublons et les groupes\n\nSi la même personne, la même photo ou la même ligne se trouve à l'entraînement et au test, le modèle n'a qu'à la reconnaître. Cherche les doublons avec `df.duplicated().sum()`, et découpe par personne.\n\n## Fuite n° 4 : le temps\n\nPour prédire les ventes de mars, tu n'as pas la moyenne de l'année entière. Chaque variable doit pouvoir être calculée avec ce qui était connu **ce jour-là**.\n\n## Comment les repérer\n\n- Un score étonnamment haut : cherche une fuite avant de fêter le résultat.\n- Une seule colonne qui pèse presque tout : demande-toi quand elle est remplie.\n- Pour chaque colonne, pose la question : « aurai-je cette valeur au moment de prédire ? »\n- Mets toute la préparation dans un pipeline, tu le feras au module 6.\n\n## À toi\n\nDans le deuxième bloc, passe de 2000 colonnes à 50. L'écart entre les deux scores se réduit-il ? Pourquoi ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Tu calcules la moyenne de toutes les lignes pour normaliser, puis tu découpes en entraînement et test. Est-ce une fuite ?",
       "choix": [
        "Oui",
        "Non"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "La moyenne contient déjà de l'information sur le test. Découpe d'abord, calcule la moyenne sur l'entraînement ensuite."
      },
      {
       "genre": "qcm",
       "enonce": "Pour prédire si un client va résilier, quelle colonne faut-il retirer ?",
       "choix": [
        "Son ancienneté",
        "La date de clôture du compte",
        "Son forfait"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Elle n'est remplie que pour ceux qui sont déjà partis : au moment de prédire, tu ne l'auras pas."
      },
      {
       "genre": "code",
       "enonce": "Écris une normalisation sans fuite : la moyenne et l'écart type viennent de l'entraînement, et servent aussi au test.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom statistics import mean, pstdev\n\ndef normaliser(train, test):\n    m, s = mean(train), pstdev(train)\n    return [(x - m) / s for x in train], [(x - m) / s for x in test]\n\nprint(normaliser([2, 4, 6, 8], [5])[1])  # [0.0]\n```"
      }
     ],
     "videos": []
    }
   ]
  },
  {
   "titre": "Arbres et forêts",
   "resume": "Les modèles les plus utiles sur des données en tableau.",
   "lecons": [
    {
     "id": "construire-un-arbre-de-decision",
     "titre": "Construire un arbre de décision",
     "minutes": 18,
     "fichier": "cours/05-arbres-et-forets/01-construire-un-arbre-de-decision.md",
     "texte": "## Une suite de questions\n\nUn arbre de décision pose des questions simples, l'une après l'autre : « Ancienneté inférieure à 6 mois ? », puis « Plus de 3 appels ? ». À la fin, il donne la réponse la plus fréquente parmi les exemples arrivés au même endroit.\n\n## Mesurer le mélange\n\nUne bonne question sépare les classes. Pour la choisir, on mesure le mélange d'un groupe avec l'**impureté de Gini** : 0 quand tout le monde a la même étiquette, 0,5 quand deux classes sont à égalité.\n\n```python\ndef gini(etiquettes):\n    n = len(etiquettes)\n    return 1 - sum((etiquettes.count(c) / n) ** 2 for c in set(etiquettes))\n\nprint(gini([1, 1, 1, 1]), gini([1, 1, 0, 0]), gini([1, 0, 0, 0]))\n```\n\n```text\n0.0 0.5 0.375\n```\n\n## Trouver la meilleure question\n\nDes clients avec leur ancienneté en mois, et s'ils sont partis :\n\n```python\nclients = [(2, 1), (3, 1), (5, 1), (8, 0), (9, 1), (14, 0), (20, 0), (30, 0)]\n\ndef qualite(seuil):\n    gauche = [y for x, y in clients if x <= seuil]\n    droite = [y for x, y in clients if x > seuil]\n    n = len(clients)\n    return len(gauche) / n * gini(gauche) + len(droite) / n * gini(droite)\n\nfor seuil in (2, 3, 5, 8, 9, 14, 20):\n    print(f'ancienneté <= {seuil:<3} impureté restante {qualite(seuil):.3f}')\n```\n\n```text\nancienneté <= 2   impureté restante 0.429\nancienneté <= 3   impureté restante 0.333\nancienneté <= 5   impureté restante 0.200\nancienneté <= 8   impureté restante 0.375\nancienneté <= 9   impureté restante 0.200\nancienneté <= 14  impureté restante 0.333\nancienneté <= 20  impureté restante 0.429\n```\n\nDeux seuils sont à égalité, 5 et 9 mois. L'arbre en garde un.\n\nEn général, il essaie tous les seuils de toutes les variables, choisit le meilleur, puis recommence dans chaque groupe. C'est tout l'algorithme.\n\n## Avec scikit-learn\n\n```python\nfrom sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n\niris = load_iris()\nnoms = ['long. sépale', 'larg. sépale', 'long. pétale', 'larg. pétale']\narbre = DecisionTreeClassifier(max_depth=2, random_state=0).fit(iris.data, iris.target)\nprint(export_text(arbre, feature_names=noms))\n```\n\n```text\n|--- larg. pétale <= 0.80\n|   |--- class: 0\n|--- larg. pétale >  0.80\n|   |--- larg. pétale <= 1.75\n|   |   |--- class: 1\n|   |--- larg. pétale >  1.75\n|   |   |--- class: 2\n```\n\nCes 150 fleurs appartiennent à trois espèces. Deux questions sur les pétales suffisent à bien les séparer. On peut lire et critiquer chaque décision : c'est la grande force des arbres.\n\n## Ce qu'un arbre fait bien, et moins bien\n\n- Pas besoin de normaliser : seul l'ordre des valeurs compte.\n- Il trouve seul des règles comme « l'étage aide, mais seulement avec ascenseur ».\n- Il découpe en marches d'escalier : une simple droite lui demande beaucoup de questions.\n- Il est instable : quelques lignes en plus peuvent donner un arbre très différent.\n\n## Limiter sa croissance\n\n`max_depth` limite le nombre de questions successives. `min_samples_leaf` impose un nombre minimum d'exemples à chaque arrivée. Sans limite, l'arbre apprend ses exemples par cœur.\n\n## À toi\n\nEntraîne l'arbre avec `max_depth=4` et relis ses règles. À partir de quel moment les questions te semblent-elles trop précises pour être vraies en général ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Un groupe contient 5 oui et 5 non. Quelle est son impureté de Gini, `1 - p² - q²` ?",
       "choix": [],
       "reponse": 0.5,
       "tolerance": 0.001,
       "corrige": "1 − 0,25 − 0,25 = 0,5 : c'est le maximum pour deux classes."
      },
      {
       "genre": "qcm",
       "enonce": "Que cherche l'arbre à chaque question ?",
       "choix": [
        "À séparer le mieux possible les classes",
        "À couper les données en deux moitiés égales"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Il choisit la question qui fait le plus baisser l'impureté moyenne, même si les groupes sont de tailles différentes."
      },
      {
       "genre": "code",
       "enonce": "Écris une fonction `gini` qui prend une liste d'étiquettes, quel que soit leur nombre de classes.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef gini(etiquettes):\n    n = len(etiquettes)\n    return 1 - sum((etiquettes.count(c) / n) ** 2 for c in set(etiquettes))\n\nprint(gini(['oui', 'oui', 'non', 'non']))  # 0.5\nprint(gini(['oui', 'oui']))  # 0.0\n```"
      }
     ],
     "videos": [
      {
       "titre": "Tout savoir sur les arbres de décision - LES MODELES D'ARBRES #2",
       "auteur": "AI for you - Morgan Gautherot",
       "url": "https://www.youtube.com/watch?v=gxS_R1Ph9ak"
      },
      {
       "titre": "Les Bases De L'Arbre De Décision Expliquées Simplement | 100JoursDeML -Jour 54",
       "auteur": "LeCoinStat",
       "url": "https://www.youtube.com/watch?v=EgyIY9vKrcU"
      }
     ]
    },
    {
     "id": "les-forets-aleatoires",
     "titre": "Les forêts aléatoires",
     "minutes": 17,
     "fichier": "cours/05-arbres-et-forets/02-les-forets-aleatoires.md",
     "texte": "## L'avis de la foule\n\nUn arbre profond est instable : il se trompe, mais jamais deux fois de la même façon si on change ses données. Une forêt aléatoire en entraîne des centaines, tous un peu différents, et réunit leurs réponses. Les erreurs qui vont dans des sens opposés se compensent.\n\n## Pourquoi ça marche\n\nImagine des votants qui ont raison 60 % du temps, chacun de son côté :\n\n```python\nimport numpy as np\n\nalea = np.random.default_rng(8)\nfor n in (1, 11, 101, 501):\n    votes = alea.random((5000, n)) < 0.6\n    print(n, 'votants : la majorité a raison', round((votes.mean(axis=1) > 0.5).mean() * 100), '% du temps')\n```\n\n```text\n1 votants : la majorité a raison 60 % du temps\n11 votants : la majorité a raison 75 % du temps\n101 votants : la majorité a raison 98 % du temps\n501 votants : la majorité a raison 100 % du temps\n```\n\nCela suppose des erreurs **indépendantes**. Cent copies du même arbre n'apportent rien. Il faut donc les rendre différents.\n\n## Deux sources de hasard\n\n- **Les lignes** : chaque arbre reçoit un tirage avec remise. Certaines lignes y sont plusieurs fois, d'autres pas du tout.\n- **Les colonnes** : à chaque question, l'arbre ne regarde qu'une partie des variables, tirée au sort.\n\n```python\ntirage = alea.integers(0, 1000, 1000)\nprint('part des lignes vues par un arbre :', round(len(set(tirage.tolist())) / 1000, 2))\n```\n\n```text\npart des lignes vues par un arbre : 0.65\n```\n\nEnviron un tiers des lignes n'est pas vu par un arbre donné. On peut s'en servir pour le noter : c'est le score **hors sac**, sans jeu de validation à part.\n\n## Un arbre contre une forêt\n\n```python\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = load_breast_cancer(return_X_y=True)\narbre = DecisionTreeClassifier(random_state=0)\nforet = RandomForestClassifier(n_estimators=200, oob_score=True, random_state=0)\n\nprint('arbre', cross_val_score(arbre, X, y, cv=5).mean().round(3))\nprint('forêt', cross_val_score(foret, X, y, cv=5).mean().round(3))\nforet.fit(X, y)\nprint('hors sac', round(foret.oob_score_, 3))\n```\n\n```text\narbre 0.917\nforêt 0.96\nhors sac 0.965\n```\n\n## Quelles variables comptent ?\n\nLa méthode la plus parlante : mélanger une colonne au hasard et regarder de combien le score baisse.\n\n```python\nfrom sklearn.inspection import permutation_importance\nfrom sklearn.model_selection import train_test_split\n\nnoms = load_breast_cancer().feature_names\nX_train, X_val, y_train, y_val = train_test_split(X, y, random_state=0, stratify=y)\nforet.fit(X_train, y_train)\nr = permutation_importance(foret, X_val, y_val, n_repeats=5, random_state=0)\nfor i in r.importances_mean.argsort()[::-1][:4]:\n    print(noms[i], r.importances_mean[i].round(3))\n```\n\n```text\nworst concave points 0.007\nmean concave points 0.006\nmean concavity 0.004\nworst symmetry 0.004\n```\n\nLes valeurs sont petites, car beaucoup de colonnes se ressemblent : quand l'une est brouillée, une autre la remplace. « Peu importante » veut donc parfois dire « remplaçable ».\n\n## Les réglages\n\n- `n_estimators` : plus il y en a, plus le résultat est stable, et plus c'est long. En ajouter ne fait pas surapprendre.\n- `max_features` : moins de colonnes par question donne des arbres plus variés.\n- `min_samples_leaf` : à augmenter si les données sont bruitées.\n\nUne forêt donne souvent un bon résultat sans réglage. C'est un excellent deuxième modèle, juste après la référence linéaire.\n\n## À toi\n\nCompare 5, 50 et 200 arbres. À partir de combien le score ne bouge-t-il presque plus ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Sur 100 arbres, 73 votent « oui ». Quelle probabilité de « oui » annonce la forêt si on compte les votes, en pour cent ?",
       "choix": [],
       "reponse": 73,
       "tolerance": 0,
       "corrige": "73 %. Remarque : scikit-learn fait la moyenne des probabilités de chaque arbre, ce qui donne un résultat proche."
      },
      {
       "genre": "qcm",
       "enonce": "Pourquoi donner à chaque arbre des données un peu différentes ?",
       "choix": [
        "Pour aller plus vite",
        "Pour que leurs erreurs ne soient pas toutes les mêmes"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Des arbres identiques feraient les mêmes erreurs. S'ils diffèrent, une partie des erreurs se compense."
      },
      {
       "genre": "code",
       "enonce": "Écris un tirage avec remise de `n` lignes, puis le vote majoritaire d'une liste de réponses.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nimport random\nfrom collections import Counter\n\ndef tirage(lignes):\n    return [random.choice(lignes) for _ in lignes]\n\ndef vote(reponses):\n    return Counter(reponses).most_common(1)[0][0]\n\nprint(len(tirage([1, 2, 3, 4])))  # 4\nprint(vote(['oui', 'non', 'oui']))  # oui\n```"
      }
     ],
     "videos": [
      {
       "titre": "Tout savoir sur le Random Forest - LES MODELES D'ARBRES #8",
       "auteur": "AI for you - Morgan Gautherot",
       "url": "https://www.youtube.com/watch?v=QQN5NjJtUcc"
      },
      {
       "titre": "La sagesse des forêts | Intelligence Artificielle 17",
       "auteur": "Science4All",
       "url": "https://www.youtube.com/watch?v=D2IazsNG9_g"
      }
     ]
    },
    {
     "id": "le-gradient-boosting",
     "titre": "Le gradient boosting",
     "minutes": 24,
     "fichier": "cours/05-arbres-et-forets/03-le-gradient-boosting.md",
     "texte": "## Des arbres qui se corrigent\n\nDans une forêt, les arbres travaillent en parallèle. En boosting, ils travaillent **à la suite** : chaque petit arbre apprend à corriger ce que les précédents ont laissé.\n\n## Le construire à la main\n\nPour une régression, la recette tient en quelques lignes : partir de la moyenne, calculer ce qui reste à expliquer, entraîner un petit arbre dessus, ajouter une fraction de sa réponse, recommencer.\n\n```python\nimport numpy as np\nfrom sklearn.tree import DecisionTreeRegressor\n\nalea = np.random.default_rng(9)\nX = alea.uniform(0, 6, (300, 1))\ny = np.sin(X[:, 0]) * 10 + alea.normal(0, 1, 300)\n\ntaux = 0.1\npred = np.full(300, y.mean())\narbres = []\nfor etape in range(101):\n    if etape in (0, 1, 10, 50, 100):\n        print(f'{etape:>3} arbres : erreur {np.mean((y - pred) ** 2):.2f}')\n    reste = y - pred\n    a = DecisionTreeRegressor(max_depth=2).fit(X, reste)\n    pred += taux * a.predict(X)\n    arbres.append(a)\n```\n\n```text\n  0 arbres : erreur 53.09\n  1 arbres : erreur 44.11\n 10 arbres : erreur 10.11\n 50 arbres : erreur 0.81\n100 arbres : erreur 0.67\n```\n\nLe **taux d'apprentissage** joue le même rôle que le pas de la descente de gradient. Pour l'erreur au carré, le reste est justement la direction du gradient, d'où le nom de la méthode.\n\n## Avec scikit-learn\n\n```python\nfrom sklearn.ensemble import GradientBoostingRegressor\nfrom sklearn.metrics import mean_squared_error\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_val, y_train, y_val = train_test_split(X, y, random_state=0)\nm = GradientBoostingRegressor(n_estimators=800, learning_rate=0.1, max_depth=3, random_state=0)\nm.fit(X_train, y_train)\n\ncourbe = [mean_squared_error(y_val, p) for p in m.staged_predict(X_val)]\nmeilleur = int(np.argmin(courbe)) + 1\nprint('meilleur nombre d\\'arbres :', meilleur, '| erreur', round(min(courbe), 2))\nprint('avec 800 arbres : erreur', round(courbe[-1], 2))\n```\n\n```text\nmeilleur nombre d'arbres : 38 | erreur 1.32\navec 800 arbres : erreur 1.59\n```\n\nContrairement à une forêt, ajouter des arbres sans fin **fait surapprendre**.\n\n## S'arrêter au bon moment\n\n```python\nm = GradientBoostingRegressor(n_estimators=800, learning_rate=0.1, max_depth=3, random_state=0,\n                              validation_fraction=0.2, n_iter_no_change=20)\nm.fit(X_train, y_train)\nprint('arbres utilisés :', m.n_estimators_)\nprint('erreur', round(mean_squared_error(y_val, m.predict(X_val)), 2))\n```\n\n```text\narbres utilisés : 51\nerreur 1.29\n```\n\nAvec `n_iter_no_change=20`, l'entraînement s'arrête quand 20 arbres de suite n'apportent plus rien sur la part mise de côté.\n\n## Les réglages, dans l'ordre\n\n- `learning_rate` : commence à 0,1. Plus petit donne souvent un peu mieux, mais demande plus d'arbres.\n- Le nombre d'arbres : laisse l'arrêt automatique décider.\n- `max_depth` : de 2 à 6. Des arbres courts suffisent.\n- `subsample` : une valeur comme 0,8 ajoute du hasard et limite le surapprentissage.\n\n## XGBoost, LightGBM, CatBoost\n\nCes bibliothèques appliquent la même idée, en plus rapide, avec des raffinements. Dans scikit-learn, `HistGradientBoostingClassifier` s'en approche et accepte les valeurs manquantes. Sur des données en tableau, cette famille est souvent la meilleure.\n\n## À toi\n\nDans le premier bloc, essaie `taux = 1`, puis `taux = 0.01`. Que devient l'erreur après 100 arbres ? Pourquoi une erreur d'entraînement plus basse n'est-elle pas forcément une bonne nouvelle ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Que prédit chaque nouvel arbre en gradient boosting, pour une régression ?",
       "choix": [
        "La valeur finale",
        "L'erreur qui reste après les arbres précédents"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Les arbres se suivent et chacun corrige ce qui reste. Dans une forêt, ils sont au contraire indépendants."
      },
      {
       "genre": "nombre",
       "enonce": "La prédiction actuelle est 100, la vraie valeur 140. Un arbre prédit parfaitement le reste, avec un taux d'apprentissage de 0,1. Nouvelle prédiction ?",
       "choix": [],
       "reponse": 104,
       "tolerance": 0,
       "corrige": "Reste = 40, et 100 + 0,1 × 40 = 104. On avance à petits pas pour moins surapprendre."
      },
      {
       "genre": "code",
       "enonce": "Simule 50 étapes de boosting pour une seule valeur : départ 0, cible 10, taux 0,1, chaque arbre prédisant exactement le reste.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\np = 0.0\nfor _ in range(50):\n    p += 0.1 * (10 - p)\n\nprint(round(p, 2))  # 9.95\n```\nLe reste est multiplié par 0,9 à chaque étape."
      }
     ],
     "videos": [
      {
       "titre": "Tout savoir sur les Gradient Boosting Tree - LES MODELES D'ARBRES #14",
       "auteur": "AI for you - Morgan Gautherot",
       "url": "https://www.youtube.com/watch?v=RILUEcARYGQ"
      },
      {
       "titre": "Comparaison de modèle XGBoost, LightGBM et CatBoost en Python - Le Guide Complet",
       "auteur": "LeCoinStat",
       "url": "https://www.youtube.com/watch?v=ozpK9P9sMIo"
      }
     ]
    },
    {
     "id": "projet-predire-le-depart-d-un-client",
     "titre": "Projet : prédire le départ d'un client",
     "minutes": 40,
     "fichier": "cours/05-arbres-et-forets/04-projet-predire-le-depart-d-un-client.md",
     "texte": "## La question\n\nUne entreprise veut appeler les clients qui risquent de partir. Son équipe peut passer **100 appels**. Le modèle doit donc fournir une liste, classée par risque. C'est cette contrainte qui guide tout le projet.\n\n## Les données\n\nDes clients inventés, avec des règles proches de la réalité : on part davantage au début, sans engagement et après plusieurs appels au support.\n\n```python\nimport numpy as np\nimport pandas as pd\n\nalea = np.random.default_rng(10)\nn = 4000\ndf = pd.DataFrame({\n    'anciennete': alea.integers(1, 72, n),\n    'engagement': alea.integers(0, 2, n),\n    'appels_support': alea.poisson(1.2, n),\n    'facture': alea.normal(45, 15, n).clip(10).round(2),\n    'retards': alea.poisson(0.4, n),\n})\nz = (-2.2 - 0.03 * df['anciennete'] - 1.1 * df['engagement'] + 0.55 * df['appels_support']\n     + 0.02 * df['facture'] + 0.5 * df['retards']\n     + 1.2 * ((df['anciennete'] < 12) & (df['appels_support'] >= 2)))\ndf['parti'] = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)\nprint(df.head())\nprint('part de départs :', df['parti'].mean().round(3))\n```\n\n```text\n   anciennete  engagement  appels_support  facture  retards  parti\n0          56           1               1    24.42        0      0\n1          68           1               2    39.73        0      0\n2          19           0               1    64.15        0      0\n3          15           0               3    45.08        0      1\n4          57           1               2    33.38        2      1\npart de départs : 0.172\n```\n\n## Une référence qui a du sens\n\nQue ferait l'équipe sans modèle ? Peut-être appeler ceux qui ont le plus contacté le support. C'est cette règle qu'il faut battre, et pas le hasard.\n\n```python\nfrom sklearn.model_selection import train_test_split\n\nX, y = df.drop(columns='parti'), df['parti']\nX_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\nX_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.33, random_state=0, stratify=y_reste)\n\ndef departs_trouves(scores, vrais, appels=100):\n    choisis = np.argsort(-np.asarray(scores), kind='stable')[:appels]\n    return int(np.asarray(vrais)[choisis].sum())\n\nprint('au hasard, on en trouverait environ', round(100 * y_val.mean()))\nprint('règle « appels au support » :', departs_trouves(X_val['appels_support'], y_val))\n```\n\n```text\nau hasard, on en trouverait environ 17\nrègle « appels au support » : 41\n```\n\n## Comparer trois modèles\n\n```python\nfrom sklearn.ensemble import GradientBoostingClassifier, RandomForestClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nmodeles = {\n    'logistique': make_pipeline(StandardScaler(), LogisticRegression()),\n    'forêt': RandomForestClassifier(300, min_samples_leaf=10, random_state=0),\n    'boosting': GradientBoostingClassifier(n_estimators=150, learning_rate=0.05, max_depth=3, random_state=0),\n}\nfor nom, m in modeles.items():\n    m.fit(X_train, y_train)\n    print(nom, ':', departs_trouves(m.predict_proba(X_val)[:, 1], y_val), 'départs sur 100 appels')\n```\n\n```text\nlogistique : 64 départs sur 100 appels\nforêt : 62 départs sur 100 appels\nboosting : 64 départs sur 100 appels\n```\n\nSi les écarts sont de quelques départs seulement, ils peuvent venir du hasard. Le plus simple reste alors un bon choix.\n\n## Le test, une seule fois\n\nOn retient la régression logistique, facile à expliquer à l'équipe.\n\n```python\nfinal = modeles['logistique'].fit(X_reste, y_reste)\np = final.predict_proba(X_test)[:, 1]\nprint('modèle :', departs_trouves(p, y_test), '| règle simple :', departs_trouves(X_test['appels_support'], y_test))\n```\n\n```text\nmodèle : 47 | règle simple : 39\n```\n\nL'avance sur la règle simple est plus petite que pendant la validation. C'est fréquent, et c'est pour cela qu'on annonce le score de test, pas celui de validation.\n\n## Expliquer\n\n```python\ncoefs = pd.Series(final[-1].coef_[0], index=X.columns)\nprint(coefs.sort_values().round(2))\n```\n\n```text\nanciennete       -0.74\nengagement       -0.60\nfacture           0.30\nretards           0.32\nappels_support    0.79\ndtype: float64\n```\n\nUn coefficient positif augmente le risque annoncé. L'équipe peut vérifier que ces signes correspondent à son expérience.\n\n## Attention à la conclusion\n\nLe modèle dit **qui** risque de partir, pas ce qui le ferait rester. Pour savoir si l'appel sert à quelque chose, il faut comparer deux groupes tirés au sort, l'un appelé et l'autre non.\n\n## Pour aller plus loin\n\n- Un appel coûte 2 € et un client gardé rapporte 60 €. Si un appel sur cinq convainc un client sur le départ, l'opération est-elle rentable ?\n- Refais le classement pour 30 appels, puis pour 300. L'avantage du modèle est-il le même ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Le modèle signale 200 clients, dont 60 allaient vraiment partir. Une relance coûte 2 €. Combien coûte la relance par départ réellement repéré ? (deux décimales)",
       "choix": [],
       "reponse": 6.67,
       "tolerance": 0.01,
       "corrige": "200 × 2 = 400 €, et 400 / 60 = 6,67 €."
      },
      {
       "genre": "qcm",
       "enonce": "L'équipe peut appeler 100 clients par semaine. Que lui donner ?",
       "choix": [
        "Tous ceux au-dessus de 50 %",
        "Les 100 plus fortes probabilités de départ"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "C'est la capacité d'action qui fixe le seuil, pas la valeur 0,5."
      },
      {
       "genre": "code",
       "enonce": "À partir d'un dictionnaire client → probabilité, renvoie les `n` clients à appeler en premier.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef a_appeler(probas, n):\n    return sorted(probas, key=probas.get, reverse=True)[:n]\n\nprint(a_appeler({'Ana': 0.2, 'Bob': 0.9, 'Cléo': 0.6}, 2))  # ['Bob', 'Cléo']\n```"
      }
     ],
     "videos": [
      {
       "titre": "Exercice corrigé - Decision Tree et Random Forest avec scikit-learn en Python | Cycle avancé IA #4",
       "auteur": "EpiMed Open Course",
       "url": "https://www.youtube.com/watch?v=ydk1mUqwsVQ"
      }
     ]
    }
   ]
  },
  {
   "titre": "Préparer les données",
   "resume": "Transformer un fichier brut en quelque chose qu'un modèle peut lire.",
   "lecons": [
    {
     "id": "que-faire-des-valeurs-manquantes",
     "titre": "Que faire des valeurs manquantes",
     "minutes": 15,
     "fichier": "cours/06-preparer-les-donnees/01-que-faire-des-valeurs-manquantes.md",
     "texte": "## Un trou n'est pas un zéro\n\nUn formulaire mal rempli, un capteur en panne, une question ajoutée en cours de route : presque tous les vrais fichiers ont des trous. La plupart des modèles refusent de tourner avec. Et remplacer un trou par 0 invente souvent une information fausse.\n\n## Compter d'abord\n\n```python\nimport numpy as np\nimport pandas as pd\n\nalea = np.random.default_rng(11)\nn = 1000\ndf = pd.DataFrame({'age': alea.normal(42, 12, n).clip(18, 90).round(),\n                   'revenu': alea.lognormal(7.6, 0.4, n).round()})\nz = 0.0012 * df['revenu'] - 0.03 * df['age'] - 1\ndf['achat'] = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)\n\n# Les hauts revenus répondent moins souvent\ncache = alea.random(n) < np.where(df['revenu'] > 2500, 0.5, 0.1)\ndf.loc[cache, 'revenu'] = np.nan\ndf.loc[alea.random(n) < 0.05, 'age'] = np.nan\nprint(df.isna().mean().round(3))\n```\n\n```text\nage       0.041\nrevenu    0.210\nachat     0.000\ndtype: float64\n```\n\n## Pourquoi est-ce vide ?\n\nC'est la question la plus utile, et elle demande de connaître les données.\n\n- **Par hasard** : une ligne perdue. Remplacer ne pose pas de gros problème.\n- **Pour une raison visible ailleurs** : les plus âgés remplissent moins un champ en ligne.\n- **À cause de la valeur elle-même** : les hauts revenus ne répondent pas. Ici, l'absence est une information.\n\n```python\nprint(df.groupby(df['revenu'].isna())['achat'].mean().round(3))\n```\n\n```text\nrevenu\nFalse    0.496\nTrue     0.724\nName: achat, dtype: float64\n```\n\nLe taux d'achat diffère entre ceux qui ont répondu et les autres. Supprimer les lignes vides jetterait donc une partie du signal.\n\n## Remplacer, et le signaler\n\n```python\nfrom sklearn.impute import SimpleImputer\n\nX = df[['age', 'revenu']]\nremplir = SimpleImputer(strategy='median', add_indicator=True)\nprint(X.iloc[:5])\nprint(pd.DataFrame(remplir.fit_transform(X), columns=remplir.get_feature_names_out()).iloc[:5])\n```\n\n```text\n    age  revenu\n0  42.0  2100.0\n1  58.0     NaN\n2  57.0  1733.0\n3  36.0  2467.0\n4  38.0  2509.0\n    age  revenu  missingindicator_age  missingindicator_revenu\n0  42.0  2100.0                   0.0                      0.0\n1  58.0  1886.5                   0.0                      1.0\n2  57.0  1733.0                   0.0                      0.0\n3  36.0  2467.0                   0.0                      0.0\n4  38.0  2509.0                   0.0                      0.0\n```\n\nLa médiane résiste mieux aux valeurs extrêmes que la moyenne. `add_indicator=True` ajoute une colonne qui vaut 1 quand la valeur manquait.\n\n## Est-ce utile ici ?\n\n```python\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nfor signaler in (False, True):\n    m = make_pipeline(SimpleImputer(strategy='median', add_indicator=signaler), StandardScaler(), LogisticRegression())\n    s = cross_val_score(m, X, df['achat'], cv=5, scoring='roc_auc')\n    print('avec indicateur' if signaler else 'sans indicateur', s.mean().round(3))\n```\n\n```text\nsans indicateur 0.706\navec indicateur 0.742\n```\n\nLe score utilisé, l'**AUC**, vaut 0,5 pour le hasard et 1 pour un classement parfait. Il mesure si les acheteurs reçoivent bien des probabilités plus hautes que les autres.\n\n## Les autres options\n\n- **Supprimer la colonne** si presque tout manque et que l'absence ne dit rien.\n- **Une catégorie « inconnu »** pour du texte.\n- **Laisser le modèle s'en charger** : `HistGradientBoostingClassifier` accepte les trous.\n\n## À toi\n\nRemplace `'median'` par `'mean'`, puis par `'constant'` (qui met 0). Laquelle abîme le plus le score sans indicateur ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Les âges connus sont 20, 30, 40 et 90. Par quelle valeur remplacer les âges absents si on choisit la médiane ?",
       "choix": [],
       "reponse": 35,
       "tolerance": 0,
       "corrige": "La médiane est entre 30 et 40, soit 35. La moyenne, 45, est tirée par le 90."
      },
      {
       "genre": "qcm",
       "enonce": "Le revenu manque surtout chez ceux qui ont refusé de répondre. Que faire en plus de le remplacer ?",
       "choix": [
        "Rien",
        "Ajouter une colonne qui dit que la valeur manquait"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "L'absence est elle-même une information. `SimpleImputer(add_indicator=True)` ajoute cette colonne."
      },
      {
       "genre": "code",
       "enonce": "Remplace les `None` d'une liste par la médiane des valeurs connues.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom statistics import median\n\ndef completer(valeurs):\n    m = median(v for v in valeurs if v is not None)\n    return [m if v is None else v for v in valeurs]\n\nprint(completer([20, None, 40, 30]))  # [20, 30, 40, 30]\n```"
      }
     ],
     "videos": [
      {
       "titre": "SKLEARN IMPUTER : NETTOYAGE DE DONNÉES",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=QVEJJNsz-eM"
      },
      {
       "titre": "Méthodes d'imputation des données manquantes (1 et 2 sur 5)",
       "auteur": "Methodo Recherche",
       "url": "https://www.youtube.com/watch?v=eIqMY6uHr9c"
      }
     ]
    },
    {
     "id": "encoder-des-categories",
     "titre": "Encoder des catégories",
     "minutes": 16,
     "fichier": "cours/06-preparer-les-donnees/02-encoder-des-categories.md",
     "texte": "## Un modèle ne lit que des nombres\n\n« Lyon », « rouge » ou « taille M » doivent devenir des nombres. La façon de le faire change ce que le modèle croit comprendre.\n\n## Un-parmi-n\n\nOn crée une colonne par valeur, avec un 1 au bon endroit.\n\n```python\nimport pandas as pd\nfrom sklearn.preprocessing import OneHotEncoder\n\ndf = pd.DataFrame({'couleur': ['rouge', 'bleu', 'vert', 'bleu'], 'taille': ['S', 'L', 'M', 'S']})\n\nenc = OneHotEncoder(sparse_output=False, handle_unknown='ignore')\nprint(enc.fit_transform(df[['couleur']]))\nprint(enc.get_feature_names_out())\n```\n\n```text\n[[0. 1. 0.]\n [1. 0. 0.]\n [0. 0. 1.]\n [1. 0. 0.]]\n['couleur_bleu' 'couleur_rouge' 'couleur_vert']\n```\n\nAucun ordre n'est inventé entre les couleurs. C'est le bon choix par défaut quand il y a peu de valeurs différentes.\n\n## La valeur jamais vue\n\nUn jour, une couleur nouvelle arrive :\n\n```python\nprint(enc.transform(pd.DataFrame({'couleur': ['violet']})))\n```\n\n```text\n[[0. 0. 0.]]\n```\n\nGrâce à `handle_unknown='ignore'`, la ligne ne contient que des zéros au lieu de provoquer une erreur. Pense à ce cas dès le départ : il arrive toujours.\n\n## Quand l'ordre existe\n\nPour des tailles, S < M < L a un sens. On le garde, en donnant l'ordre soi-même :\n\n```python\nfrom sklearn.preprocessing import OrdinalEncoder\n\nordre = OrdinalEncoder(categories=[['S', 'M', 'L']])\nprint(ordre.fit_transform(df[['taille']]).ravel())\n```\n\n```text\n[0. 2. 1. 0.]\n```\n\nSans la liste, scikit-learn prendrait l'ordre alphabétique : L, M, S.\n\n## Quand il y a trop de valeurs\n\nUn code postal a des milliers de valeurs possibles, donc des milliers de colonnes. Trois solutions :\n\n- **Regrouper** : du code postal au département, ou tout ce qui est rare dans « autre ».\n- **Compter** : remplacer la valeur par sa fréquence.\n- **Encoder par la cible** : remplacer la ville par la moyenne de la réponse dans cette ville.\n\nLa dernière est puissante et dangereuse, car elle utilise la réponse. `TargetEncoder` calcule ces moyennes par validation croisée pour éviter la fuite.\n\n```python\nimport numpy as np\nfrom sklearn.preprocessing import TargetEncoder\n\nalea = np.random.default_rng(12)\nvilles = alea.choice(['Lyon', 'Lille', 'Brest'], 300)\nprix = np.array([{'Lyon': 4500, 'Lille': 3300, 'Brest': 2700}[v] for v in villes]) + alea.normal(0, 200, 300)\n\ncible = TargetEncoder(random_state=0).fit(villes.reshape(-1, 1), prix)\nprint(dict(zip(cible.categories_[0].tolist(), cible.encodings_[0].round().tolist())))\n```\n\n```text\n{'Brest': 2704.0, 'Lille': 3311.0, 'Lyon': 4501.0}\n```\n\n## Et avec des arbres ?\n\nUn arbre découpe par seuils. Avec un codage par numéros, il peut isoler une valeur en plusieurs questions. L'ordre inventé le gêne donc moins qu'un modèle linéaire, mais il ne l'aide pas non plus.\n\n## À toi\n\nRetire `handle_unknown='ignore'` et relance les deux premiers blocs. Lis bien le message d'erreur : tu le reverras.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Une colonne « couleur » a 4 valeurs possibles. Combien de colonnes crée un encodage un-parmi-n complet ?",
       "choix": [],
       "reponse": 4,
       "tolerance": 0,
       "corrige": "Une colonne de 0 et de 1 par valeur possible."
      },
      {
       "genre": "qcm",
       "enonce": "Pourquoi éviter rouge = 1, vert = 2, bleu = 3 avec une régression linéaire ?",
       "choix": [
        "Les nombres sont trop petits",
        "Cela invente un ordre et des distances"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Le modèle croirait que le vert est « entre » le rouge et le bleu. Pour des tailles S, M, L, un ordre a en revanche du sens."
      },
      {
       "genre": "code",
       "enonce": "Écris un encodage un-parmi-n sans bibliothèque.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef encoder(valeurs):\n    noms = sorted(set(valeurs))\n    return noms, [[int(v == n) for n in noms] for v in valeurs]\n\nprint(encoder(['rouge', 'bleu', 'rouge']))  # (['bleu', 'rouge'], [[0, 1], [1, 0], [0, 1]])\n```\nAvec scikit-learn, `OneHotEncoder(handle_unknown='ignore')` supporte aussi les valeurs jamais vues."
      }
     ],
     "videos": [
      {
       "titre": "scikit-learn: Encodage et Normalisation des données+Train_Test_Split()#6",
       "auteur": "JAFWINDATA",
       "url": "https://www.youtube.com/watch?v=DUt597w8lYw"
      }
     ]
    },
    {
     "id": "creer-des-variables-utiles",
     "titre": "Créer des variables utiles",
     "minutes": 20,
     "fichier": "cours/06-preparer-les-donnees/03-creer-des-variables-utiles.md",
     "texte": "## Donner au modèle ce que tu sais déjà\n\nUn modèle voit des colonnes, pas le monde. Si tu sais que les gens louent plus de vélos aux heures de bureau, donne-lui l'heure et le jour. Une bonne variable apporte souvent plus qu'un modèle plus compliqué.\n\n## Des locations de vélos imaginaires\n\n```python\nimport numpy as np\nimport pandas as pd\n\nalea = np.random.default_rng(13)\ndf = pd.DataFrame({'moment': pd.date_range('2025-01-01', periods=24 * 120, freq='h')})\nh, semaine = df['moment'].dt.hour, df['moment'].dt.dayofweek < 5\ndf['temperature'] = (8 + 6 * np.sin((h - 9) / 24 * 2 * np.pi) + alea.normal(0, 3, len(df))).round(1)\npointe = semaine & h.isin([8, 9, 17, 18])\nmoyenne = 20 + 90 * pointe + 25 * (~semaine & h.between(11, 18)) + 1.5 * df['temperature'].clip(0)\ndf['locations'] = alea.poisson(moyenne)\nprint(df.head(3))\n```\n\n```text\n               moment  temperature  locations\n0 2025-01-01 00:00:00          9.2         41\n1 2025-01-01 01:00:00         -6.4         21\n2 2025-01-01 02:00:00          5.1         25\n```\n\n## Avec la seule température\n\n```python\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\ncoupe = 24 * 90  # on entraîne sur les 90 premiers jours\n\ndef evaluer(X, nom):\n    m = LinearRegression().fit(X[:coupe], df['locations'][:coupe])\n    e = mean_absolute_error(df['locations'][coupe:], m.predict(X[coupe:]))\n    print(f'{nom} : erreur moyenne {e:.1f} locations')\n\nevaluer(df[['temperature']], 'température')\n```\n\n```text\ntempérature : erreur moyenne 20.3 locations\n```\n\nOn teste sur les 30 derniers jours, car on veut prédire l'avenir.\n\n## Sortir l'information d'une date\n\n```python\nX = df[['temperature']].copy()\nX['heure'] = df['moment'].dt.hour\nX['week_end'] = (df['moment'].dt.dayofweek >= 5).astype(int)\nevaluer(X, '+ heure et week-end')\n\nX['pointe'] = (X['heure'].isin([8, 9, 17, 18]) & (X['week_end'] == 0)).astype(int)\nX['balade'] = (X['heure'].between(11, 18) & (X['week_end'] == 1)).astype(int)\nevaluer(X, '+ pointe et balade')\n```\n\n```text\n+ heure et week-end : erreur moyenne 20.8 locations\n+ pointe et balade : erreur moyenne 5.0 locations\n```\n\nL'heure brute n'aide pas : pour une droite, 23 h serait « plus » que 8 h. C'est la connaissance du sujet qui fait la différence.\n\n## Les recettes qui reviennent\n\n- **Rapports** : prix par m², dépense par commande, dettes sur revenus.\n- **Écarts** : jours depuis le dernier achat, différence avec la moyenne habituelle.\n- **Logarithme** : pour des montants très étalés, `np.log1p(x)` resserre les grandes valeurs.\n- **Résumés du passé** : moyenne des 7 derniers jours, nombre d'achats sur 3 mois.\n- **Cycles** : pour que 23 h soit proche de 0 h, on remplace l'heure par un sinus et un cosinus.\n\n```python\nheures = np.array([0, 6, 12, 23])\nprint(np.sin(2 * np.pi * heures / 24).round(2))\nprint(np.cos(2 * np.pi * heures / 24).round(2))\n```\n\n```text\n[ 0.    1.    0.   -0.26]\n[ 1.    0.   -1.    0.97]\n```\n\nRegarde les colonnes de 0 h et de 23 h : elles sont presque identiques.\n\n## Deux pièges\n\n- **La fuite** : une moyenne du passé doit exclure le jour à prédire. Avec pandas, `shift(1)` avant `rolling(7)`.\n- **L'abondance** : cent variables créées au hasard ajoutent surtout du bruit. Garde celles qui améliorent la validation.\n\n## À toi\n\nAjoute la moyenne des locations à la même heure la veille : `df['locations'].shift(24)`. Les 24 premières lignes seront vides, remplis-les avec 0. L'erreur baisse-t-elle encore ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Un logement de 60 m² coûte 210000 €. Quel est son prix au m² ?",
       "choix": [],
       "reponse": 3500,
       "tolerance": 0,
       "corrige": "210000 / 60 = 3500 € par m². Attention : calculé avec le prix à prédire, ce ratio serait une fuite."
      },
      {
       "genre": "qcm",
       "enonce": "Tu prédis des ventes par heure. Que tirer de « 2025-03-14 18:30 » ?",
       "choix": [
        "Le texte tel quel",
        "L'heure, le jour de la semaine, le mois"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Le modèle ne sait pas lire une date. Tu lui donnes les habitudes qu'elle contient."
      },
      {
       "genre": "code",
       "enonce": "À partir d'une date `AAAA-MM-JJ`, renvoie le mois et indique si c'est un week-end.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom datetime import date\n\ndef variables(texte):\n    d = date.fromisoformat(texte)\n    return {'mois': d.month, 'week_end': d.weekday() >= 5}\n\nprint(variables('2025-03-15'))  # {'mois': 3, 'week_end': True}\n```"
      }
     ],
     "videos": [
      {
       "titre": "FEATURE SELECTION avec SKLEARN (23/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=T4nZDuakYlU"
      }
     ]
    },
    {
     "id": "tout-assembler-dans-un-pipeline",
     "titre": "Tout assembler dans un pipeline",
     "minutes": 22,
     "fichier": "cours/06-preparer-les-donnees/04-tout-assembler-dans-un-pipeline.md",
     "texte": "## Le problème des étapes éparpillées\n\nRemplir les trous, normaliser, encoder, entraîner : chaque étape apprend quelque chose sur les données d'entraînement, et doit être rejouée à l'identique sur chaque nouvelle ligne. À la main, on finit par en oublier une, ou par créer une fuite. Un **pipeline** les attache ensemble.\n\n## Des données mélangées\n\n```python\nimport numpy as np\nimport pandas as pd\n\nalea = np.random.default_rng(14)\nn = 1200\ndf = pd.DataFrame({\n    'age': alea.normal(40, 12, n).clip(18, 85).round(),\n    'revenu': alea.lognormal(7.6, 0.4, n).round(),\n    'ville': alea.choice(['Lyon', 'Lille', 'Brest', 'Nice'], n, p=[0.4, 0.3, 0.2, 0.1]),\n    'forfait': alea.choice(['base', 'plus', 'pro'], n),\n})\nz = 0.0008 * df['revenu'] - 0.03 * df['age'] + df['forfait'].map({'base': -0.8, 'plus': 0, 'pro': 1}) + 0.5 * (df['ville'] == 'Lyon') - 0.8\ny = (alea.random(n) < 1 / (1 + np.exp(-z))).astype(int)\ndf.loc[alea.random(n) < 0.1, 'revenu'] = np.nan\nprint(df.head(3))\n```\n\n```text\n    age  revenu  ville forfait\n0  48.0  2934.0   Lyon     pro\n1  28.0  1766.0   Nice     pro\n2  21.0  3586.0  Lille    base\n```\n\n## Une préparation par type de colonne\n\n```python\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline, make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nnums = ['age', 'revenu']\ncats = ['ville', 'forfait']\n\npreparation = ColumnTransformer([\n    ('nums', make_pipeline(SimpleImputer(strategy='median'), StandardScaler()), nums),\n    ('cats', OneHotEncoder(handle_unknown='ignore'), cats),\n])\nmodele = Pipeline([('preparation', preparation), ('classeur', LogisticRegression(max_iter=1000))])\n```\n\n## Il s'utilise comme un modèle\n\n```python\nfrom sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(df, y, test_size=0.25, random_state=0, stratify=y)\nmodele.fit(X_train, y_train)\nprint('test', round(modele.score(X_test, y_test), 3))\n\nnouveau = pd.DataFrame([{'age': 33, 'revenu': None, 'ville': 'Paris', 'forfait': 'pro'}])\nprint('nouveau client', modele.predict_proba(nouveau)[0, 1].round(2))\n```\n\n```text\ntest 0.683\nnouveau client 0.71\n```\n\nUn revenu absent, une ville jamais vue : le pipeline s'en sort, avec les règles apprises sur l'entraînement.\n\n## Régler la préparation elle-même\n\nChaque étape a un nom, et on atteint ses réglages avec deux tirets bas.\n\n```python\nfrom sklearn.model_selection import GridSearchCV\n\nrecherche = GridSearchCV(modele, {\n    'preparation__nums__simpleimputer__strategy': ['median', 'mean'],\n    'classeur__C': [0.01, 0.1, 1, 10],\n}, cv=5)\nrecherche.fit(X_train, y_train)\nprint(recherche.best_params_)\nprint('validation croisée', round(recherche.best_score_, 3))\n```\n\n```text\n{'classeur__C': 0.1, 'preparation__nums__simpleimputer__strategy': 'mean'}\nvalidation croisée 0.692\n```\n\nÀ chaque tour, la médiane et les moyennes sont recalculées sur la seule partie d'entraînement. La fuite devient impossible.\n\n## Changer de modèle en une ligne\n\n```python\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import cross_val_score\n\nforet = Pipeline([('preparation', preparation), ('classeur', RandomForestClassifier(200, min_samples_leaf=5, random_state=0))])\nprint('forêt', cross_val_score(foret, X_train, y_train, cv=5).mean().round(3))\n```\n\n```text\nforêt 0.682\n```\n\n## Ajouter ta propre étape\n\n`FunctionTransformer` transforme une fonction ordinaire en étape de pipeline :\n\n```python\nfrom sklearn.preprocessing import FunctionTransformer\n\njournal = make_pipeline(SimpleImputer(strategy='median'), FunctionTransformer(np.log1p), StandardScaler())\nprint(journal.fit_transform(X_train[['revenu']])[:3].round(2).ravel())\n```\n\n```text\n[-0.38 -0.13 -0.84]\n```\n\n## À toi\n\nMets `journal` à la place de la préparation de la colonne `revenu`, en laissant `age` comme avant. Il te faudra trois lignes dans `ColumnTransformer` au lieu de deux.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Quel est le principal intérêt d'un pipeline ?",
       "choix": [
        "Il rend le modèle plus précis",
        "Il applique les mêmes étapes partout, sans fuite"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "En validation croisée, la préparation est réapprise sur chaque partie d'entraînement. C'est ce qu'on oublie en le faisant à la main."
      },
      {
       "genre": "qcm",
       "enonce": "Que fait `pipeline.predict(X)` avec les étapes de préparation ?",
       "choix": [
        "Il les réapprend sur X",
        "Il applique ce qu'elles ont appris pendant fit"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Il appelle `transform`, jamais `fit`, sur les nouvelles données."
      },
      {
       "genre": "code",
       "enonce": "Assemble un pipeline qui complète et normalise les colonnes `nums`, encode les colonnes `cats`, puis entraîne une régression logistique.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\npreparation = ColumnTransformer([\n    ('nums', make_pipeline(SimpleImputer(strategy='median'), StandardScaler()), nums),\n    ('cats', OneHotEncoder(handle_unknown='ignore'), cats),\n])\nmodele = make_pipeline(preparation, LogisticRegression(max_iter=1000))\nmodele.fit(X_train, y_train)\n```"
      }
     ],
     "videos": [
      {
       "titre": "PYTHON SKLEARN PRE-PROCESSING + PIPELINE (22/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=OGWwzm304Xs"
      },
      {
       "titre": "SKLEARN PIPELINE AVANCÉE",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=41mnga4ptso"
      }
     ]
    }
   ]
  },
  {
   "titre": "Apprendre sans étiquettes",
   "resume": "Trouver des groupes et des anomalies quand personne n'a donné la réponse.",
   "lecons": [
    {
     "id": "regrouper-avec-k-means",
     "titre": "Regrouper avec k-means",
     "minutes": 18,
     "fichier": "cours/07-apprendre-sans-etiquettes/01-regrouper-avec-k-means.md",
     "texte": "## Quand il n'y a pas de réponse\n\nJusqu'ici, chaque exemple avait une étiquette. Souvent, personne ne l'a donnée. L'apprentissage **non supervisé** cherche une organisation dans les données seules. k-means cherche `k` groupes de points proches les uns des autres.\n\n## L'algorithme en deux gestes\n\n- Attribuer chaque point au centre le plus proche.\n- Déplacer chaque centre à la moyenne de ses points.\n\nOn recommence jusqu'à ce que rien ne bouge.\n\n```python\nimport numpy as np\n\nalea = np.random.default_rng(15)\nX = np.vstack([alea.normal(c, 0.7, (60, 2)) for c in ([0, 0], [4, 1], [1.5, 4])])\n\ncentres = X[[0, 60, 120]]\nfor tour in range(10):\n    distances = np.linalg.norm(X[:, None] - centres, axis=2)\n    groupe = distances.argmin(axis=1)\n    nouveaux = np.array([X[groupe == k].mean(axis=0) for k in range(3)])\n    if np.allclose(nouveaux, centres):\n        break\n    centres = nouveaux\nprint('arrêt au tour', tour)\nprint(centres.round(2))\n```\n\n```text\narrêt au tour 2\n[[0.15 0.05]\n [3.91 1.01]\n [1.49 4.  ]]\n```\n\nLes points ont été tirés autour de (0, 0), (4, 1) et (1.5, 4). Les centres trouvés en sont proches.\n\n## Avec scikit-learn\n\n```python\nfrom sklearn.cluster import KMeans\n\nkm = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)\nprint(km.cluster_centers_.round(2))\nprint('taille des groupes', np.bincount(km.labels_))\nprint('un nouveau point va dans le groupe', km.predict([[3.5, 0.5]])[0])\n```\n\n```text\n[[3.91 1.01]\n [1.49 4.  ]\n [0.15 0.05]]\ntaille des groupes [60 60 60]\nun nouveau point va dans le groupe 0\n```\n\nLe résultat dépend du point de départ. `n_init=10` fait dix essais et garde le meilleur. Le numéro d'un groupe n'a aucun sens en soi : il peut changer d'un lancement à l'autre.\n\n## Combien de groupes ?\n\nL'**inertie**, somme des distances au carré, baisse toujours quand on ajoute des groupes. On cherche plutôt l'endroit où elle cesse de baisser vite. Le **score de silhouette** compare, pour chaque point, la distance à son groupe et au groupe voisin : plus il est proche de 1, mieux les groupes sont séparés.\n\n```python\nfrom sklearn.metrics import silhouette_score\n\nfor k in range(2, 7):\n    m = KMeans(k, n_init=10, random_state=0).fit(X)\n    print(k, 'groupes | inertie', round(m.inertia_), '| silhouette', round(silhouette_score(X, m.labels_), 2))\n```\n\n```text\n2 groupes | inertie 619 | silhouette 0.46\n3 groupes | inertie 176 | silhouette 0.66\n4 groupes | inertie 150 | silhouette 0.55\n5 groupes | inertie 128 | silhouette 0.44\n6 groupes | inertie 106 | silhouette 0.35\n```\n\n## Normaliser avant\n\nk-means mesure des distances. Avec un revenu en euros et un âge en années, seul le revenu compterait.\n\n```python\nfrom sklearn.preprocessing import StandardScaler\n\nclients = np.array([[25, 21000], [60, 21500], [27, 24000], [62, 24500]])\nprint('brut      ', KMeans(2, n_init=10, random_state=0).fit_predict(clients))\nprint('normalisé ', KMeans(2, n_init=10, random_state=0).fit_predict(StandardScaler().fit_transform(clients)))\n```\n\n```text\nbrut       [1 1 0 0]\nnormalisé  [0 1 0 1]\n```\n\nLe premier regroupement suit le revenu, à quelques milliers d'euros près. Après normalisation, l'âge compte enfin, et les groupes changent : les jeunes d'un côté, les plus âgés de l'autre.\n\n## Ses limites\n\n- Il cherche des groupes ronds et de taille voisine. Pour des formes allongées, regarde `DBSCAN` ou `GaussianMixture`.\n- Il trouve **toujours** `k` groupes, même dans du pur hasard.\n- Une valeur extrême déplace un centre à elle seule.\n\n## À toi\n\nDonne à k-means 180 points tirés avec `alea.uniform(0, 4, (180, 2))`. Que vaut la silhouette pour 3 groupes ? Compare avec celle obtenue plus haut.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Un groupe contient les points 2, 4 et 9. Où se place son centre ?",
       "choix": [],
       "reponse": 5,
       "tolerance": 0,
       "corrige": "Le centre est la moyenne : 15 / 3 = 5."
      },
      {
       "genre": "qcm",
       "enonce": "Pourquoi normaliser avant k-means ?",
       "choix": [
        "Sinon la variable aux plus grands nombres décide de tout",
        "Sinon l'algorithme refuse de tourner"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "k-means mesure des distances. Un revenu en euros écraserait un âge en années."
      },
      {
       "genre": "code",
       "enonce": "Écris une étape de k-means sur des nombres : attribuer chaque point au centre le plus proche, puis recalculer les centres.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef etape(points, centres):\n    groupes = [[] for _ in centres]\n    for p in points:\n        i = min(range(len(centres)), key=lambda k: abs(p - centres[k]))\n        groupes[i].append(p)\n    return [sum(g) / len(g) if g else c for g, c in zip(groupes, centres)]\n\nprint(etape([1, 2, 3, 10, 12], [0, 9]))  # [2.0, 11.0]\n```\nOn répète jusqu'à ce que les centres ne bougent plus."
      }
     ],
     "videos": [
      {
       "titre": "APPRENTISSAGE NON-SUPERVISÉ avec Python (24/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=FTtzd31IAOw"
      },
      {
       "titre": "Comprendre K means (K moyennes) -Exemple Pratique -Machine Learning / Apprentissage automatique",
       "auteur": "Comprendre l'informatique",
       "url": "https://www.youtube.com/watch?v=_j6em0xbdlM"
      }
     ]
    },
    {
     "id": "reduire-les-dimensions-avec-l-acp",
     "titre": "Réduire les dimensions avec l'ACP",
     "minutes": 20,
     "fichier": "cours/07-apprendre-sans-etiquettes/02-reduire-les-dimensions-avec-l-acp.md",
     "texte": "## Trop de colonnes pour les voir\n\nAvec 13 mesures par vin, impossible de tracer un graphique. Or beaucoup de colonnes se répètent en partie. L'**analyse en composantes principales** (ACP) fabrique de nouveaux axes, dans l'ordre d'importance, et permet de n'en garder que quelques-uns.\n\n## L'idée en deux dimensions\n\n```python\nimport numpy as np\nfrom sklearn.decomposition import PCA\n\nalea = np.random.default_rng(16)\ntaille = alea.normal(170, 9, 300)\nenvergure = taille * 1.02 + alea.normal(0, 3, 300)\nP = np.column_stack([taille, envergure])\n\nacp = PCA().fit(P)\nprint('directions'); print(acp.components_.round(2))\nprint('part de variance', acp.explained_variance_ratio_.round(3))\n```\n\n```text\ndirections\n[[ 0.68  0.73]\n [ 0.73 -0.68]]\npart de variance [0.976 0.024]\n```\n\nLa première direction mélange les deux mesures : c'est « être grand ». La seconde est le petit écart entre les deux. Garder un seul axe fait perdre très peu d'information. Le signe d'une direction est arbitraire.\n\n## Sur les vins\n\nL'ACP suit les grandes variations. Sans normaliser, la colonne aux plus grands nombres prendrait toute la place.\n\n```python\nfrom sklearn.datasets import load_wine\nfrom sklearn.preprocessing import StandardScaler\n\nvins = load_wine()\nX, y = vins.data, vins.target\nprint('sans normaliser', PCA(2).fit(X).explained_variance_ratio_.round(3))\n\nX_norm = StandardScaler().fit_transform(X)\nacp = PCA().fit(X_norm)\nprint('après', acp.explained_variance_ratio_[:5].round(3))\nprint('cumul', acp.explained_variance_ratio_.cumsum()[:8].round(2))\n```\n\n```text\nsans normaliser [0.998 0.002]\naprès [0.362 0.192 0.111 0.071 0.066]\ncumul [0.36 0.55 0.67 0.74 0.8  0.85 0.89 0.92]\n```\n\n## Voir 13 dimensions en 2\n\n```python\nimport matplotlib.pyplot as plt\n\nX2 = PCA(2).fit_transform(X_norm)\nplt.figure(figsize=(7, 4))\nfor k, couleur, forme in ((0, '#3d5af3', 'o'), (1, '#e08a1e', 's'), (2, '#1f8a4c', '^')):\n    plt.scatter(X2[y == k, 0], X2[y == k, 1], s=16, color=couleur, marker=forme, label=f'type {k + 1}')\nplt.xlabel('Axe 1')\nplt.ylabel('Axe 2')\nplt.legend()\nplt.show()\n```\n\n![Les vins projetés sur deux axes forment trois nuages bien séparés, un par type](../figures/acp.png)\n\nL'ACP n'a jamais vu le type des vins. Pourtant, les trois groupes apparaissent.\n\n## Donner un sens aux axes\n\n```python\nimport pandas as pd\n\npoids = pd.Series(acp.components_[0], index=vins.feature_names)\nprint(poids.sort_values(key=abs, ascending=False).head(4).round(2))\n```\n\n```text\nflavanoids                      0.42\ntotal_phenols                   0.39\nod280/od315_of_diluted_wines    0.38\nproanthocyanins                 0.31\ndtype: float64\n```\n\nUn axe est un mélange de colonnes. On peut parfois le nommer, mais pas toujours.\n\n## Quand s'en servir\n\n- **Pour voir** : une première carte des données.\n- **Pour alléger** : moins de colonnes, entraînement plus rapide.\n- **Pour débruiter** : les derniers axes contiennent surtout du hasard.\n\nL'ACP ignore la réponse à prédire. Un axe peu étalé peut être décisif, alors vérifie toujours le score avant et après. Pour des cartes de données plus tortueuses, t-SNE et UMAP existent, mais les distances entre leurs groupes ne se lisent pas au pied de la lettre.\n\n## À toi\n\nCombien d'axes faut-il pour garder 90 % de la variance ? `PCA(0.9)` les choisit pour toi : vérifie avec `n_components_`.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Trois axes expliquent 55 %, 25 % et 10 % de la variance. Quelle part gardes-tu avec les deux premiers, en pour cent ?",
       "choix": [],
       "reponse": 80,
       "tolerance": 0,
       "corrige": "55 + 25 = 80 %."
      },
      {
       "genre": "qcm",
       "enonce": "Que cherche le premier axe d'une ACP ?",
       "choix": [
        "La direction où les données s'étalent le plus",
        "La variable la plus utile pour prédire"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "L'ACP ne connaît pas la réponse à prédire. Une direction très étalée n'est pas toujours la plus utile."
      },
      {
       "genre": "code",
       "enonce": "Réduis `X` à deux dimensions après normalisation, et affiche la part de variance gardée.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\nacp = PCA(n_components=2)\nX2 = acp.fit_transform(StandardScaler().fit_transform(X))\nprint(acp.explained_variance_ratio_.sum())\n```"
      }
     ],
     "videos": [
      {
       "titre": "Comprendre l'ACP en Moins de 20 min: Analyse en Composantes Principales -Guide Pour Débutants",
       "auteur": "LeCoinStat",
       "url": "https://www.youtube.com/watch?v=IhBjLeDpOGg"
      },
      {
       "titre": "Game of ACP : l'Analyse en Composantes Principales expliquée par les personnages de Game of Thrones",
       "auteur": "Stat' Apprendra",
       "url": "https://www.youtube.com/watch?v=VdpNEjStT5g"
      }
     ]
    },
    {
     "id": "detecter-des-anomalies",
     "titre": "Détecter des anomalies",
     "minutes": 17,
     "fichier": "cours/07-apprendre-sans-etiquettes/03-detecter-des-anomalies.md",
     "texte": "## Chercher ce qui ne ressemble pas au reste\n\nUne carte bancaire utilisée dans deux pays le même jour, une machine qui chauffe, une faute de frappe dans un montant. Les anomalies sont rares, variées et rarement étiquetées. Plutôt que d'apprendre à les reconnaître, on apprend ce qui est **normal**.\n\n## Une seule variable\n\n```python\nimport numpy as np\n\nvaleurs = np.array([50, 52, 49, 51, 48, 50, 53, 47, 51, 300])\n\nz = (valeurs - valeurs.mean()) / valeurs.std()\nprint('écarts types :', z.round(1))\n\nmediane = np.median(valeurs)\nmad = np.median(np.abs(valeurs - mediane))\nprint('écart robuste :', (np.abs(valeurs - mediane) / (1.48 * mad)).round(1))\n```\n\n```text\nécarts types : [-0.3 -0.3 -0.3 -0.3 -0.4 -0.3 -0.3 -0.4 -0.3  3. ]\nécart robuste : [  0.2   0.7   0.7   0.2   1.1   0.2   1.1   1.6   0.2 112.4]\n```\n\nLa valeur 300 gonfle la moyenne et l'écart type, si bien qu'elle ne dépasse pas la limite habituelle de 3. La version robuste utilise la médiane, et l'anomalie saute aux yeux.\n\n## Plusieurs variables\n\nUne ligne peut être normale sur chaque colonne et bizarre dans l'ensemble. Exemple : une grande consommation avec un petit débit.\n\n```python\nalea = np.random.default_rng(17)\ndebit = alea.normal(50, 10, 500)\npuissance = 2 * debit + alea.normal(0, 4, 500)\nX = np.column_stack([debit, puissance])\nX = np.vstack([X, [[65, 90], [35, 110], [50, 160]]])\nprint('les trois dernières lignes sont suspectes')\nprint(X[-3:])\n```\n\n```text\nles trois dernières lignes sont suspectes\n[[ 65.  90.]\n [ 35. 110.]\n [ 50. 160.]]\n```\n\n## La forêt d'isolement\n\nElle découpe les données au hasard. Un point isolé se retrouve seul en peu de coupes, alors qu'un point au milieu des autres en demande beaucoup.\n\n```python\nfrom sklearn.ensemble import IsolationForest\n\nforet = IsolationForest(n_estimators=300, random_state=0).fit(X)\nnote = foret.score_samples(X)  # plus c'est bas, plus c'est anormal\nsuspects = note.argsort()[:8]\nprint('lignes les plus anormales :', suspects)\n```\n\n```text\nlignes les plus anormales : [362  73 141 502 419 326 258 276]\n```\n\nNous avions ajouté les lignes 500, 501 et 502. Une seule figure dans la liste. La forêt a surtout retenu des points extrêmes mais réguliers, et elle a manqué deux combinaisons étranges. Aucun outil ne trouve tout.\n\n## Utiliser ce qu'on sait\n\nIci, puissance et débit sont liés. Il est plus direct de prédire l'un par l'autre, puis de surveiller l'écart :\n\n```python\nfrom sklearn.linear_model import HuberRegressor\n\nm = HuberRegressor().fit(X[:, [0]], X[:, 1])\nreste = X[:, 1] - m.predict(X[:, [0]])\nmad = np.median(np.abs(reste - np.median(reste)))\nalerte = np.abs(reste) / (1.48 * mad) > 5\nprint('alertes aux lignes', np.where(alerte)[0])\n```\n\n```text\nalertes aux lignes [500 501 502]\n```\n\n`HuberRegressor` est une régression linéaire peu sensible aux points aberrants. Cette méthode simple retrouve les trois lignes ajoutées, parce qu'elle s'appuie sur la relation entre les variables.\n\n## Avant de supprimer une anomalie\n\nDemande-toi ce qu'elle est :\n\n- **Une erreur** de saisie ou de mesure : corrige-la ou retire-la.\n- **Un événement rare et réel** : c'est peut-être exactement ce que tu cherches.\n\nChaque alerte demande du temps à quelqu'un. Règle le nombre d'alertes sur ce que l'équipe peut vérifier.\n\n## À toi\n\nChange la limite `5` en `3`. Combien d'alertes de plus obtiens-tu ? Lesquelles sont de vraies anomalies ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Moyenne 50, écart type 4. À combien d'écarts types se trouve la valeur 62 ?",
       "choix": [],
       "reponse": 3,
       "tolerance": 0,
       "corrige": "(62 − 50) / 4 = 3. Beaucoup de règles simples alertent à partir de 3."
      },
      {
       "genre": "qcm",
       "enonce": "Pourquoi la médiane est-elle souvent préférable ici à la moyenne ?",
       "choix": [
        "Elle se calcule plus vite",
        "Une anomalie énorme ne la déplace presque pas"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Une valeur extrême gonfle la moyenne et l'écart type, et peut ainsi se cacher elle-même."
      },
      {
       "genre": "code",
       "enonce": "Repère les valeurs hors de l'intervalle `[Q1 - 1,5 × EI, Q3 + 1,5 × EI]`, où EI = Q3 − Q1.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom statistics import quantiles\n\ndef anomalies(v):\n    q1, _, q3 = quantiles(v, n=4)\n    marge = 1.5 * (q3 - q1)\n    return [x for x in v if x < q1 - marge or x > q3 + marge]\n\nprint(anomalies([10, 11, 12, 12, 13, 14, 60]))  # [60]\n```"
      }
     ],
     "videos": [
      {
       "titre": "DÉTECTION D’ANOMALIES : 4 méthodes essentielles expliquées simplement en Machine Learning !",
       "auteur": "Statistical Models for Social Sciences",
       "url": "https://www.youtube.com/watch?v=s1QW1Js_8RY"
      }
     ]
    },
    {
     "id": "projet-segmenter-une-clientele",
     "titre": "Projet : segmenter une clientèle",
     "minutes": 35,
     "fichier": "cours/07-apprendre-sans-etiquettes/04-projet-segmenter-une-clientele.md",
     "texte": "## Le but\n\nUne boutique veut écrire des messages différents selon les clients. Personne n'a défini les groupes : c'est à toi de les trouver, puis de les rendre utilisables.\n\n## Des commandes aux clients\n\nOn part souvent d'une liste de commandes. Celles-ci sont inventées :\n\n```python\nimport numpy as np\nimport pandas as pd\n\nalea = np.random.default_rng(18)\nlignes = []\nprofils = [(120, 12, 45, 60), (150, 2, 40, 250), (60, 5, 190, 40), (120, 1, 60, 30)]\nclient = 0\nfor nombre, commandes, panier, recent in profils:\n    for _ in range(nombre):\n        client += 1\n        dernier = alea.exponential(recent)\n        for _ in range(1 + alea.poisson(commandes - 1)):\n            lignes.append((client, 365 - min(360, dernier + alea.uniform(0, 100)), alea.gamma(6, panier / 6)))\ndf = pd.DataFrame(lignes, columns=['client', 'jour', 'montant']).round({'jour': 0, 'montant': 2})\nprint(len(df), 'commandes de', df['client'].nunique(), 'clients')\n```\n\n```text\n2102 commandes de 450 clients\n```\n\n## Trois nombres par client\n\nLa méthode **RFM** résume un client par sa récence, sa fréquence et son montant.\n\n```python\nrfm = df.groupby('client').agg(\n    recence=('jour', lambda j: 365 - j.max()),\n    frequence=('jour', 'size'),\n    panier=('montant', 'mean'),\n)\nprint(rfm.describe().loc[['min', '50%', 'max']].round(1))\n```\n\n```text\n     recence  frequence  panier\nmin      3.0        1.0    11.8\n50%     78.5        2.0    46.1\nmax    360.0       20.0   281.3\n```\n\n## Préparer\n\nLa fréquence et le panier sont très étalés. Un logarithme resserre les grandes valeurs, puis on normalise.\n\n```python\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nfrom sklearn.preprocessing import StandardScaler\n\nX = StandardScaler().fit_transform(np.log1p(rfm))\nfor k in range(2, 8):\n    m = KMeans(k, n_init=10, random_state=0).fit(X)\n    print(k, 'groupes : silhouette', round(silhouette_score(X, m.labels_), 3))\n```\n\n```text\n2 groupes : silhouette 0.398\n3 groupes : silhouette 0.461\n4 groupes : silhouette 0.414\n5 groupes : silhouette 0.392\n6 groupes : silhouette 0.378\n7 groupes : silhouette 0.363\n```\n\nLe score préfère trois groupes, mais il ne décide pas seul. Des groupes très nets peuvent être inutiles, et des groupes un peu flous très pratiques. Essayons quatre groupes, pour voir si les portraits sont plus utiles.\n\n## Décrire chaque groupe\n\n```python\nrfm['groupe'] = KMeans(4, n_init=10, random_state=0).fit_predict(X)\nbilan = rfm.groupby('groupe').median().round(1)\nbilan['clients'] = rfm['groupe'].value_counts()\nbilan['part_du_chiffre'] = (rfm['frequence'] * rfm['panier']).groupby(rfm['groupe']).sum().div(df['montant'].sum()).round(2)\nprint(bilan)\n```\n\n```text\n        recence  frequence  panier  clients  part_du_chiffre\ngroupe\n0         239.0        2.0    39.4      117             0.07\n1          70.0        1.0    50.4      154             0.07\n2          50.0       12.0    43.7      119             0.43\n3          51.5        5.0   188.2       60             0.43\n```\n\nLis chaque ligne comme un portrait : « vient souvent, il y a peu de temps, petit panier ». Si tu ne sais pas résumer un groupe en une phrase, il ne servira à personne.\n\n## Le groupe est-il stable ?\n\nUn bon découpage ne doit pas changer du tout au tout si on retire quelques clients.\n\n```python\nfrom sklearn.metrics import adjusted_rand_score\n\nscores = []\nfor g in range(5):\n    garde = alea.random(len(X)) < 0.8\n    m = KMeans(4, n_init=10, random_state=g).fit(X[garde])\n    scores.append(adjusted_rand_score(rfm['groupe'], m.predict(X)))\nprint('accord avec le découpage initial :', np.round(scores, 2))\n```\n\n```text\naccord avec le découpage initial : [0.97 0.95 0.99 0.91 0.96]\n```\n\nLe score vaut 1 quand les deux découpages sont identiques, et 0 quand ils ne se ressemblent pas plus que par hasard.\n\n## Passer à l'action\n\nPour chaque groupe, écris une ligne : portrait, action, mesure du résultat. Par exemple : « gros panier, peu fréquent : proposer une livraison offerte, mesurer le nombre de commandes à 60 jours ». Deux groupes qui reçoivent la même action n'en font qu'un.\n\n## Pour aller plus loin\n\n- Compare 3, 4 et 5 groupes en écrivant les portraits. Lequel est le plus facile à expliquer ?\n- Pour savoir si l'action marche, garde dans chaque groupe quelques clients qui ne la reçoivent pas.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Comment savoir si tes groupes sont utiles ?",
       "choix": [
        "Ils ont tous la même taille",
        "Tu peux décrire chacun et agir différemment pour lui"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Un bon score technique ne suffit pas. Si deux groupes appellent la même action, réunis-les."
      },
      {
       "genre": "nombre",
       "enonce": "Un client a dépensé 480 € en 6 commandes. Quel est son panier moyen ?",
       "choix": [],
       "reponse": 80,
       "tolerance": 0,
       "corrige": "480 / 6 = 80 €."
      },
      {
       "genre": "code",
       "enonce": "À partir d'une liste de commandes `(client, jour, montant)`, calcule pour chaque client son dernier jour, son nombre de commandes et sa dépense totale.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef profils(commandes):\n    r = {}\n    for client, jour, montant in commandes:\n        d, n, t = r.get(client, (0, 0, 0))\n        r[client] = (max(d, jour), n + 1, t + montant)\n    return r\n\nprint(profils([('Ana', 3, 20), ('Ana', 9, 30), ('Bob', 5, 10)]))  # {'Ana': (9, 2, 50), 'Bob': (5, 1, 10)}\n```\nCes trois nombres, normalisés, forment une bonne entrée pour k-means."
      }
     ],
     "videos": [
      {
       "titre": "EXPLORATORY DATA ANALYSIS - CORRIGÉ (27/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=u64sWJEP4S0"
      }
     ]
    }
   ]
  },
  {
   "titre": "Réseaux de neurones",
   "resume": "Du neurone seul à un réseau entraîné avec PyTorch.",
   "lecons": [
    {
     "id": "un-neurone-puis-une-couche",
     "titre": "Un neurone, puis une couche",
     "minutes": 20,
     "fichier": "cours/08-reseaux-de-neurones/01-un-neurone-puis-une-couche.md",
     "texte": "## Tu connais déjà le neurone\n\nUne somme pondérée, une constante, puis une fonction : c'est la régression logistique. Un neurone fait exactement cela.\n\n```python\nimport numpy as np\n\ndef relu(z):\n    return np.maximum(0, z)\n\nx = np.array([3, 4])\npoids = np.array([2, -1])\nbiais = 0.5\nprint(relu(x @ poids + biais))\n```\n\n```text\n2.5\n```\n\nLa fonction finale s'appelle l'**activation**. **ReLU** laisse passer les nombres positifs et remplace les négatifs par 0. Le signe `@` calcule la somme des produits.\n\n## Une couche : plusieurs neurones d'un coup\n\nChaque neurone regarde les mêmes entrées avec ses propres poids. On range ces poids dans une matrice, une colonne par neurone.\n\n```python\nW = np.array([[2, -1, 0.5],\n              [-1, 0, 1]])\nb = np.array([0.5, 1, -2])\nprint(W.shape)\nprint(relu(x @ W + b))\n```\n\n```text\n(2, 3)\n[2.5 0.  3.5]\n```\n\n2 entrées, 3 neurones : 6 poids et 3 biais, soit 9 paramètres.\n\n## Pourquoi une activation ?\n\nSans elle, deux couches de suite reviennent à une seule :\n\n```python\nalea = np.random.default_rng(19)\nA, B = alea.normal(size=(2, 4)), alea.normal(size=(4, 1))\nprint((x @ A) @ B, x @ (A @ B))\n```\n\n```text\n[-5.18646725] [-5.18646725]\n```\n\nLes deux calculs donnent le même résultat. On aurait un modèle linéaire, quel que soit le nombre de couches. L'activation casse cette équivalence et permet les courbes.\n\n## Ce qu'une droite ne sait pas faire\n\nLe problème **XOR** : répondre 1 si une seule des deux entrées vaut 1. Aucune droite ne sépare ces quatre points. Deux neurones cachés suffisent, avec des poids choisis à la main :\n\n```python\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\nW1 = np.array([[1, 1], [1, 1]])\nb1 = np.array([0, -1])\nW2 = np.array([1, -2])\n\ncachee = relu(X @ W1 + b1)\nprint(cachee)\nprint('sortie', cachee @ W2)\n```\n\n```text\n[[0 0]\n [1 0]\n [1 0]\n [2 1]]\nsortie [0 1 1 0]\n```\n\nLe premier neurone compte les entrées actives. Le second ne s'allume que si les deux le sont, et la sortie le soustrait deux fois. La couche cachée a fabriqué de nouvelles variables, comme tu l'as fait à la main au module 6. Un réseau apprend à les fabriquer seul.\n\n## Laisser l'entraînement trouver\n\n```python\nfrom sklearn.datasets import make_moons\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neural_network import MLPClassifier\n\nX, y = make_moons(600, noise=0.2, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0)\ndroite = LogisticRegression().fit(X_train, y_train)\nreseau = MLPClassifier((16, 16), max_iter=2000, random_state=0).fit(X_train, y_train)\nprint('droite', round(droite.score(X_test, y_test), 3))\nprint('réseau', round(reseau.score(X_test, y_test), 3))\n```\n\n```text\ndroite 0.867\nréseau 0.94\n```\n\nVa aussi voir la page **Labo** du site : tu y poses des points et tu regardes un petit réseau chercher sa frontière.\n\n## À toi\n\nCombien de paramètres a ce réseau, avec 2 entrées, deux couches de 16 et 1 sortie ? Vérifie avec `sum(w.size for w in reseau.coefs_ + reseau.intercepts_)`.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Un neurone a pour poids 2 et −1, pour biais 0,5, et une activation ReLU. Que renvoie-t-il pour les entrées 3 et 4 ?",
       "choix": [],
       "reponse": 2.5,
       "tolerance": 0.001,
       "corrige": "2 × 3 − 1 × 4 + 0,5 = 2,5. ReLU laisse passer les nombres positifs."
      },
      {
       "genre": "nombre",
       "enonce": "Une couche relie 4 entrées à 8 neurones, avec un biais par neurone. Combien de paramètres ?",
       "choix": [],
       "reponse": 40,
       "tolerance": 0,
       "corrige": "4 × 8 poids + 8 biais = 40."
      },
      {
       "genre": "code",
       "enonce": "Écris une couche complète avec ReLU, sans bibliothèque.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef couche(entrees, poids, biais):\n    return [max(0, sum(e * p for e, p in zip(entrees, ligne)) + b)\n            for ligne, b in zip(poids, biais)]\n\nprint(couche([3, 4], [[2, -1], [-1, 0]], [0.5, 1]))  # [2.5, 0]\n```\nSans l'activation, empiler des couches reviendrait à n'en avoir qu'une seule."
      }
     ],
     "videos": [
      {
       "titre": "PROGRAMMATION d'un NEURONE ARTIFICIEL (DEEP LEARNING 5)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=5TpBe7KTAHE"
      },
      {
       "titre": "RÉSEAU DE NEURONES (2 COUCHES) - DEEP LEARNING 7",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=YMP-lU-xqyc"
      }
     ]
    },
    {
     "id": "la-retropropagation-pas-a-pas",
     "titre": "La rétropropagation pas à pas",
     "minutes": 28,
     "fichier": "cours/08-reseaux-de-neurones/02-la-retropropagation-pas-a-pas.md",
     "texte": "## Le même but, avec plus de réglages\n\nPour entraîner un réseau, il faut le gradient de l'erreur par rapport à **chaque** poids. La rétropropagation les calcule tous en un seul passage, de la sortie vers l'entrée.\n\n## La règle de la chaîne\n\nSi `w` change `u`, et que `u` change `y`, alors l'effet de `w` sur `y` est le produit des deux effets.\n\n```python\nw, x = 2.0, 3.0\nu = w * x - 1\ny = u ** 2\n\ndy_du = 2 * u\ndu_dw = x\nprint('gradient', dy_du * du_dw)\n```\n\n```text\ngradient 30.0\n```\n\nUn réseau est une longue chaîne de ce genre. On multiplie les effets, maillon après maillon.\n\n## Un réseau à une couche cachée\n\nReprenons XOR, cette fois sans choisir les poids. D'abord le calcul **vers l'avant**, en gardant les résultats intermédiaires :\n\n```python\nimport numpy as np\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)\ny = np.array([[0], [1], [1], [0]], dtype=float)\n\nalea = np.random.default_rng(0)\nW1, b1 = alea.normal(size=(2, 8)), np.zeros(8)\nW2, b2 = alea.normal(size=(8, 1)), np.zeros(1)\n\ndef avant(X):\n    h = np.tanh(X @ W1 + b1)\n    p = 1 / (1 + np.exp(-(h @ W2 + b2)))\n    return h, p\n\nh, p = avant(X)\nprint(h.shape, p.shape)\nprint(p.ravel().round(2))\n```\n\n```text\n(4, 8) (4, 1)\n[0.5  0.64 0.63 0.75]\n```\n\nLa couche cachée utilise `tanh`, une activation en forme de S entre −1 et 1.\n\n## Vers l'arrière\n\n```python\ndef arriere(X, y, h, p):\n    n = len(X)\n    d2 = (p - y) / n                    # effet sur la somme de sortie\n    gW2, gb2 = h.T @ d2, d2.sum(axis=0)\n    d1 = (d2 @ W2.T) * (1 - h ** 2)     # on remonte à travers W2, puis tanh\n    gW1, gb1 = X.T @ d1, d1.sum(axis=0)\n    return gW1, gb1, gW2, gb2\n```\n\n- `p - y` vient de la perte logistique combinée à la sigmoïde : la formule se simplifie ainsi.\n- `W2.T` renvoie l'erreur vers les neurones cachés, en proportion de leur poids.\n- `1 - h²` est la dérivée de `tanh`.\n\n## Vérifier avant de croire\n\nUne erreur de signe ne provoque aucun message. On compare donc à un calcul direct : bouger un poids d'un rien et regarder la perte.\n\n```python\ndef perte():\n    _, p = avant(X)\n    return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))\n\ngW1, _, _, _ = arriere(X, y, *avant(X))\neps = 1e-5\nW1[0, 0] += eps; haut = perte()\nW1[0, 0] -= 2 * eps; bas = perte()\nW1[0, 0] += eps\nprint('formule', gW1[0, 0].round(6), '| numérique', round((haut - bas) / (2 * eps), 6))\n```\n\n```text\nformule -0.024568 | numérique -0.024568\n```\n\nLes deux nombres coïncident.\n\n## Entraîner\n\n```python\nfor etape in range(2001):\n    h, p = avant(X)\n    if etape % 500 == 0:\n        print(etape, 'perte', perte().round(4))\n    gW1, gb1, gW2, gb2 = arriere(X, y, h, p)\n    W1 -= 0.5 * gW1; b1 -= 0.5 * gb1\n    W2 -= 0.5 * gW2; b2 -= 0.5 * gb2\n\nprint(avant(X)[1].ravel().round(2))\n```\n\n```text\n0 perte 0.7414\n500 perte 0.0068\n1000 perte 0.0029\n1500 perte 0.0018\n2000 perte 0.0013\n[0. 1. 1. 0.]\n```\n\nLe réseau a appris XOR. PyTorch fera ces dérivées à ta place, mais tu sais maintenant ce qu'il calcule.\n\n## Quand le gradient disparaît\n\nChaque `tanh` multiplie le gradient par un nombre inférieur à 1. Après vingt couches, il ne reste presque rien, et les premières couches n'apprennent plus. ReLU, la normalisation et les connexions directes entre couches limitent ce problème.\n\n## À toi\n\nRemplace la ligne de `d1` par une version fausse, sans `(1 - h ** 2)`. La vérification numérique le détecte-t-elle ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "y = (w × x − 1)², avec w = 2 et x = 3. Combien vaut dy/dw ?",
       "choix": [],
       "reponse": 30,
       "tolerance": 0,
       "corrige": "u = 5. dy/du = 2u = 10 et du/dw = x = 3. En multipliant : 30."
      },
      {
       "genre": "qcm",
       "enonce": "Dans quel ordre la rétropropagation calcule-t-elle les gradients ?",
       "choix": [
        "De la sortie vers l'entrée",
        "De l'entrée vers la sortie"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Elle réutilise le gradient de la couche suivante, ce qui évite de tout recalculer pour chaque poids."
      },
      {
       "genre": "code",
       "enonce": "Vérifie un gradient par le calcul : compare la formule à `(f(w + h) - f(w - h)) / 2h`.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nf = lambda w: (w * 3 - 1) ** 2\nh = 1e-5\nnumerique = (f(2 + h) - f(2 - h)) / (2 * h)\n\nprint(round(numerique, 3))  # 30.0\n```\nCe test repère presque toutes les erreurs de dérivée."
      }
     ],
     "videos": [
      {
       "titre": "La BACK-PROPAGATION - DEEP LEARNING 8",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=lglt8BZ6Ld4"
      },
      {
       "titre": "La rétropropagation (backprop) | Intelligence artificielle 43",
       "auteur": "Science4All",
       "url": "https://www.youtube.com/watch?v=OgSA7liZMXI"
      }
     ]
    },
    {
     "id": "ecrire-une-boucle-d-entrainement-en-pytorch",
     "titre": "Écrire une boucle d'entraînement en PyTorch",
     "minutes": 30,
     "fichier": "cours/08-reseaux-de-neurones/03-ecrire-une-boucle-d-entrainement-en-pytorch.md",
     "texte": "## Pourquoi PyTorch\n\nPyTorch calcule les gradients tout seul et sait utiliser une carte graphique. Tu écris le calcul vers l'avant, il se charge du retour.\n\nIl ne tourne pas dans le navigateur. Installe-le sur ton ordinateur avec `pip install torch`, ou utilise un notebook en ligne. Les blocs marqués « à lancer sur ton ordinateur » n'ont pas de bouton Exécuter.\n\n## Les gradients automatiques\n\n```python local\nimport torch\n\nw = torch.tensor(2.0, requires_grad=True)\ny = (w * 3 - 1) ** 2\ny.backward()\nprint(w.grad)  # tensor(30.)\n```\n\nC'est le même gradient que dans la leçon précédente, sans écrire une seule dérivée.\n\n## Données et modèle\n\n```python local\nfrom torch import nn\nfrom torch.utils.data import DataLoader, TensorDataset\n\nX = torch.randn(2000, 2)\ny = ((X ** 2).sum(dim=1) < 1.4).long()  # 1 à l'intérieur d'un cercle\n\nchargeur = DataLoader(TensorDataset(X[:1600], y[:1600]), batch_size=64, shuffle=True)\n\nmodele = nn.Sequential(nn.Linear(2, 32), nn.ReLU(), nn.Linear(32, 2))\ncritere = nn.CrossEntropyLoss()\noptimiseur = torch.optim.Adam(modele.parameters(), lr=0.01)\n```\n\n- Le **chargeur** découpe les données en **lots** et les mélange.\n- `CrossEntropyLoss` attend les scores bruts : n'ajoute pas de softmax avant.\n- **Adam** est une descente de gradient qui adapte le pas de chaque paramètre.\n\n## La boucle\n\n```python local\nfor epoque in range(20):\n    modele.train()\n    for lot_X, lot_y in chargeur:\n        prediction = modele(lot_X)\n        perte = critere(prediction, lot_y)\n        optimiseur.zero_grad()\n        perte.backward()\n        optimiseur.step()\n\n    modele.eval()\n    with torch.no_grad():\n        exactitude = (modele(X[1600:]).argmax(dim=1) == y[1600:]).float().mean()\n    print(epoque, round(exactitude.item(), 3))\n```\n\nCinq actions par lot : prédire, mesurer, effacer les anciens gradients, calculer les nouveaux, avancer. Une **époque** est un passage complet sur les données.\n\n## La même boucle, dans ton navigateur\n\nPour voir que rien n'est magique, voici la même structure en NumPy, avec des lots et une descente simple :\n\n```python\nimport numpy as np\n\nalea = np.random.default_rng(20)\nX = alea.normal(size=(2000, 2))\ny = ((X ** 2).sum(axis=1) < 1.4).astype(float).reshape(-1, 1)\nXe, ye, Xv, yv = X[:1600], y[:1600], X[1600:], y[1600:]\n\nW1, b1 = alea.normal(size=(2, 32)), np.zeros(32)\nW2, b2 = alea.normal(size=(32, 1)) * 0.1, np.zeros(1)\n\ndef predire(X):\n    h = np.maximum(0, X @ W1 + b1)\n    return h, 1 / (1 + np.exp(-(h @ W2 + b2)))\n\nfor epoque in range(20):\n    ordre = alea.permutation(1600)\n    for i in range(0, 1600, 64):\n        lot = ordre[i:i + 64]\n        h, p = predire(Xe[lot])\n        d2 = (p - ye[lot]) / len(lot)\n        d1 = (d2 @ W2.T) * (h > 0)\n        W2 -= 0.3 * h.T @ d2; b2 -= 0.3 * d2.sum(axis=0)\n        W1 -= 0.3 * Xe[lot].T @ d1; b1 -= 0.3 * d1.sum(axis=0)\n    if epoque % 5 == 4:\n        print('époque', epoque + 1, '| exactitude', ((predire(Xv)[1] > 0.5) == yv).mean().round(3))\n```\n\n```text\népoque 5 | exactitude 0.96\népoque 10 | exactitude 0.965\népoque 15 | exactitude 0.968\népoque 20 | exactitude 0.975\n```\n\n## Les oublis classiques\n\n- `zero_grad()` absent : les gradients s'additionnent d'un lot à l'autre.\n- `eval()` absent : certaines couches, comme le dropout, continuent de se comporter comme à l'entraînement.\n- Modèle sur la carte graphique et données restées sur le processeur : PyTorch s'arrête avec une erreur.\n\n## À toi\n\nSur ton ordinateur, enlève `zero_grad()` et relance l'entraînement. Puis essaie un pas de 1 au lieu de 0,01. Dans les deux cas, que devient l'exactitude ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Que se passe-t-il si on oublie `optimiseur.zero_grad()` ?",
       "choix": [
        "Rien",
        "Les gradients s'additionnent d'un lot à l'autre",
        "PyTorch affiche une erreur"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "PyTorch accumule les gradients, sans prévenir. L'entraînement devient alors instable."
      },
      {
       "genre": "nombre",
       "enonce": "Avec 50000 images et des lots de 100, combien d'étapes compte une époque ?",
       "choix": [],
       "reponse": 500,
       "tolerance": 0,
       "corrige": "50000 / 100 = 500."
      },
      {
       "genre": "code",
       "enonce": "Remets dans l'ordre et écris les cinq actions d'une étape d'entraînement.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python local\nfor X, y in chargeur:\n    prediction = modele(X)\n    perte = critere(prediction, y)\n    optimiseur.zero_grad()\n    perte.backward()\n    optimiseur.step()\n```\nPrédire, mesurer, effacer les anciens gradients, calculer les nouveaux, avancer."
      }
     ],
     "videos": [
      {
       "titre": "Pytorch MNIST : Réseau de neurones (Part 1) - Formation à Pytorch et au NLP #2",
       "auteur": "Thibault Neveu",
       "url": "https://www.youtube.com/watch?v=08mgOwfqYh4"
      }
     ]
    },
    {
     "id": "projet-reconnaitre-des-chiffres-manuscrits",
     "titre": "Projet : reconnaître des chiffres manuscrits",
     "minutes": 40,
     "fichier": "cours/08-reseaux-de-neurones/04-projet-reconnaitre-des-chiffres-manuscrits.md",
     "texte": "## Le but\n\nLire un chiffre écrit à la main. scikit-learn fournit 1797 vraies petites images de 8 × 8 pixels : assez pour comprendre toute la démarche, et assez peu pour tourner dans ton navigateur.\n\n## Regarder les images\n\n```python\nimport matplotlib.pyplot as plt\nimport numpy as np\nfrom sklearn.datasets import load_digits\n\nchiffres = load_digits()\nprint(chiffres.images.shape, '| valeurs de', chiffres.images.min(), 'à', chiffres.images.max())\n\nfig, axes = plt.subplots(2, 8, figsize=(8, 2.4))\nfor i, ax in enumerate(axes.ravel()):\n    ax.imshow(chiffres.images[i], cmap='gray_r')\n    ax.set_title(chiffres.target[i], fontsize=10)\n    ax.axis('off')\nplt.show()\n```\n\n```text\n(1797, 8, 8) | valeurs de 0.0 à 16.0\n```\n\n![Seize petites images en niveaux de gris de chiffres écrits à la main, avec leur étiquette](../figures/chiffres.png)\n\nPour l'ordinateur, une image est un tableau de nombres. On l'aplatit en une ligne de 64 valeurs, qu'on ramène entre 0 et 1.\n\n## Une référence\n\n```python\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\nX, y = chiffres.data / 16, chiffres.target\nX_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)\nX_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.25, random_state=0, stratify=y_reste)\n\nref = LogisticRegression(max_iter=2000).fit(X_train, y_train)\nprint('régression logistique :', round(ref.score(X_val, y_val), 3))\n```\n\n```text\nrégression logistique : 0.967\n```\n\nElle est déjà très bonne. Un réseau doit faire mieux pour mériter sa place.\n\n## Un réseau\n\n```python\nfrom sklearn.neural_network import MLPClassifier\n\nfor couches in ((32,), (128,), (128, 64)):\n    m = MLPClassifier(couches, learning_rate_init=0.005, max_iter=300, random_state=0).fit(X_train, y_train)\n    parametres = sum(w.size for w in m.coefs_ + m.intercepts_)\n    print(couches, '|', parametres, 'paramètres | validation', round(m.score(X_val, y_val), 3))\n```\n\n```text\n(32,) | 2410 paramètres | validation 0.978\n(128,) | 9610 paramètres | validation 0.969\n(128, 64) | 17226 paramètres | validation 0.972\n```\n\nLe plus petit réseau fait aussi bien que les autres, avec bien moins de paramètres. Le gain sur la référence reste modeste : quelques images sur 360. Plus gros ne veut pas dire mieux.\n\n## Les erreurs\n\n```python\nfrom sklearn.metrics import confusion_matrix\n\nfinal = MLPClassifier((32,), learning_rate_init=0.005, max_iter=300, random_state=0).fit(X_reste, y_reste)\npred = final.predict(X_test)\nprint('test', round((pred == y_test).mean(), 3))\n\nC = confusion_matrix(y_test, pred)\nnp.fill_diagonal(C, 0)\nfor v, p in np.argwhere(C >= 1)[:8].tolist():\n    print('un', v, 'lu comme un', p, ':', C[v, p], 'fois')\n```\n\n```text\ntest 0.967\nun 1 lu comme un 8 : 1 fois\nun 2 lu comme un 4 : 1 fois\nun 4 lu comme un 1 : 1 fois\nun 4 lu comme un 8 : 1 fois\nun 5 lu comme un 3 : 1 fois\nun 6 lu comme un 1 : 1 fois\nun 7 lu comme un 9 : 1 fois\nun 8 lu comme un 1 : 2 fois\n```\n\nAffiche ces images : certaines sont ambiguës même pour toi.\n\n## L'image déplacée d'un pixel\n\n```python\ndef decaler(X):\n    return np.roll(X.reshape(-1, 8, 8), 1, axis=2).reshape(-1, 64)\n\nprint('images centrées', round(final.score(X_test, y_test), 3))\nprint('décalées d\\'un pixel', round(final.score(decaler(X_test), y_test), 3))\n```\n\n```text\nimages centrées 0.967\ndécalées d'un pixel 0.45\n```\n\nLe score s'effondre. Pour ce réseau, chaque pixel est une colonne sans lien avec ses voisines : un chiffre déplacé est un inconnu. Les **réseaux convolutifs** corrigent cela en faisant glisser les mêmes petits filtres sur toute l'image.\n\n## Le même projet avec une convolution\n\nÀ lancer sur ton ordinateur, avec le jeu MNIST de 70 000 images de 28 × 28 pixels, après `pip install torch torchvision` :\n\n```python local\nimport torch\nfrom torch import nn\nfrom torchvision import datasets, transforms\n\ntrain = datasets.MNIST('donnees', train=True, download=True, transform=transforms.ToTensor())\nchargeur = torch.utils.data.DataLoader(train, batch_size=100, shuffle=True)\n\nmodele = nn.Sequential(\n    nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),\n    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),\n    nn.Flatten(), nn.Linear(32 * 7 * 7, 10),\n)\ncritere = nn.CrossEntropyLoss()\noptimiseur = torch.optim.Adam(modele.parameters(), lr=0.001)\n\nfor images, etiquettes in chargeur:\n    perte = critere(modele(images), etiquettes)\n    optimiseur.zero_grad()\n    perte.backward()\n    optimiseur.step()\nprint('perte du dernier lot', perte.item())\n```\n\n## Pour aller plus loin\n\n- Ajoute à l'entraînement des copies décalées d'un pixel. C'est l'**augmentation de données**. Le score sur les images décalées remonte-t-il ?\n- Dans la version MNIST, ajoute l'évaluation sur le jeu de test avec `train=False`.",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Une image de 28 × 28 pixels est aplatie. Combien d'entrées a le réseau ?",
       "choix": [],
       "reponse": 784,
       "tolerance": 0,
       "corrige": "28 × 28 = 784."
      },
      {
       "genre": "qcm",
       "enonce": "Combien de sorties pour reconnaître les chiffres de 0 à 9 ?",
       "choix": [
        "1",
        "9",
        "10"
       ],
       "reponse": 2,
       "tolerance": 0,
       "corrige": "Une par chiffre. La plus grande donne la réponse."
      },
      {
       "genre": "code",
       "enonce": "Écris la fonction softmax, qui transforme des scores en probabilités, puis trouve le chiffre prédit.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom math import exp\n\ndef softmax(s):\n    m = max(s)\n    e = [exp(x - m) for x in s]\n    return [x / sum(e) for x in e]\n\np = softmax([1, 3, 2])\nprint([round(x, 2) for x in p])  # [0.09, 0.67, 0.24]\nprint(p.index(max(p)))  # 1\n```\nRetirer le maximum ne change pas le résultat, mais évite des nombres gigantesques."
      }
     ],
     "videos": [
      {
       "titre": "PROGRAMMER UN RÉSEAU DE NEURONES à 2 COUCHES - DEEP LEARNING 9",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=LXvSdSKw9dk"
      },
      {
       "titre": "RÉSEAU DE NEURONES PROFOND - DEEP LEARNING 10",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=4NRLysodIwY"
      }
     ]
    }
   ]
  },
  {
   "titre": "Texte et modèles de langue",
   "resume": "Représenter des mots, comprendre l'attention, adapter un modèle existant.",
   "lecons": [
    {
     "id": "du-mot-au-vecteur",
     "titre": "Du mot au vecteur",
     "minutes": 20,
     "fichier": "cours/09-texte-et-modeles-de-langue/01-du-mot-au-vecteur.md",
     "texte": "## Compter ne suffit pas\n\nAvec un-parmi-n, « chat » et « félin » sont aussi éloignés que « chat » et « tracteur ». On veut une représentation où les mots proches par le sens sont proches dans l'espace.\n\n## L'idée : regarder les voisins\n\nUn mot se reconnaît à ceux qui l'entourent. « chat » et « chien » apparaissent tous deux près de « dort », « mange » ou « jardin ». Comptons ces voisinages dans un tout petit texte :\n\n```python\nimport numpy as np\n\nphrases = '''le chat dort dans le jardin\nle chien dort dans le jardin\nle chat mange dans la cuisine\nle chien mange dans la cuisine\nle chat joue avec la balle\nle chien joue avec la balle\nle train roule vers la gare\nle bus roule vers la gare\nle train arrive dans la ville\nle bus arrive dans la ville\nle train part de la gare\nle bus part de la gare'''.split('\\n')\n\nvides = {'le', 'la', 'de', 'dans', 'avec', 'vers'}\ntextes = [[m for m in p.split() if m not in vides] for p in phrases]\nmots = sorted({m for t in textes for m in t})\nrang = {m: i for i, m in enumerate(mots)}\n\nC = np.zeros((len(mots), len(mots)))\nfor t in textes:\n    for a in t:\n        for b in t:\n            if a != b:\n                C[rang[a], rang[b]] += 1\nprint(len(mots), 'mots')\nprint('voisins de chat :', {m: int(C[rang['chat'], rang[m]]) for m in mots if C[rang['chat'], rang[m]]})\n```\n\n```text\n15 mots\nvoisins de chat : {'balle': 1, 'cuisine': 1, 'dort': 1, 'jardin': 1, 'joue': 1, 'mange': 1}\n```\n\nChaque ligne du tableau est déjà un vecteur : la liste des voisins d'un mot.\n\n## Comparer avec le cosinus\n\n```python\ndef cosinus(a, b):\n    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))\n\nfor a, b in (('chat', 'chien'), ('train', 'bus'), ('chat', 'train')):\n    print(a, b, cosinus(C[rang[a]], C[rang[b]]).round(2))\n```\n\n```text\nchat chien 1.0\ntrain bus 1.0\nchat train 0.0\n```\n\n« chat » et « chien » n'apparaissent jamais dans la même phrase, et pourtant leurs vecteurs se ressemblent : ils ont les mêmes voisins.\n\n## Des vecteurs plus courts\n\nAvec un vrai vocabulaire, le tableau aurait des dizaines de milliers de colonnes. On le compresse, comme avec l'ACP :\n\n```python\nfrom sklearn.decomposition import TruncatedSVD\n\nV = TruncatedSVD(4, random_state=0).fit_transform(C)\nprint(V.shape)\n\ndef proches(mot, n=3):\n    s = [(cosinus(V[rang[mot]], V[i]), m) for m, i in rang.items() if m != mot]\n    return [m for _, m in sorted(s, reverse=True)[:n]]\n\nprint('le plus proche de chat :', proches('chat', 1))\nprint('le plus proche de train :', proches('train', 1))\n```\n\n```text\n(15, 4)\nle plus proche de chat : ['chien']\nle plus proche de train : ['bus']\n```\n\nCes vecteurs courts s'appellent des **plongements**, ou *embeddings*. Word2vec et GloVe suivent la même idée, avec des milliards de mots et des vecteurs de 100 à 300 nombres.\n\n## Ce que cela permet\n\n- **Chercher par le sens** : « voiture en panne » trouve un texte sur une « automobile à réparer ».\n- **Partir de peu d'exemples** : le modèle sait déjà que deux mots se ressemblent.\n\n## Deux limites\n\n- **Un seul vecteur par mot** : « avocat » mélange le fruit et le métier. Les modèles à attention, dans la leçon suivante, donnent un vecteur qui dépend de la phrase.\n- **Les préjugés du texte** : si les textes associent un métier à un genre, les vecteurs aussi.\n\n## À toi\n\nAjoute deux phrases avec le mot « vélo », sur le modèle de « bus ». De quels mots devient-il proche ?",
     "exercices": [
      {
       "genre": "nombre",
       "enonce": "Quel est le produit scalaire de (1, 2, 0) et (3, 1, 5) ?",
       "choix": [],
       "reponse": 5,
       "tolerance": 0,
       "corrige": "1 × 3 + 2 × 1 + 0 × 5 = 5."
      },
      {
       "genre": "qcm",
       "enonce": "Que veut dire une similarité cosinus proche de 1 ?",
       "choix": [
        "Les vecteurs pointent dans la même direction",
        "Les mots ont le même nombre de lettres"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Seule la direction compte, pas la longueur. Des mots employés dans des contextes proches ont des vecteurs proches."
      },
      {
       "genre": "code",
       "enonce": "Écris la similarité cosinus de deux vecteurs.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom math import sqrt\n\ndef cosinus(a, b):\n    produit = sum(x * y for x, y in zip(a, b))\n    return produit / (sqrt(sum(x * x for x in a)) * sqrt(sum(y * y for y in b)))\n\nprint(round(cosinus([1, 2], [2, 4]), 3))  # 1.0\nprint(cosinus([1, 0], [0, 1]))  # 0.0\n```"
      }
     ],
     "videos": []
    },
    {
     "id": "le-mecanisme-d-attention",
     "titre": "Le mécanisme d'attention",
     "minutes": 26,
     "fichier": "cours/09-texte-et-modeles-de-langue/02-le-mecanisme-d-attention.md",
     "texte": "## Un mot dépend des autres\n\nDans « Le chat dort car il est fatigué », « il » ne veut rien dire seul. L'**attention** permet à chaque mot de regarder les autres et de prendre chez eux ce qui l'aide.\n\n## Requête, clé, valeur\n\nChaque mot fabrique trois vecteurs :\n\n- une **requête** : ce que je cherche ;\n- une **clé** : ce que je propose ;\n- une **valeur** : ce que je transmets si on me choisit.\n\nOn compare la requête d'un mot aux clés de tous les autres. Plus elles s'accordent, plus on prend de sa valeur.\n\n## Le calcul complet\n\n```python\nimport numpy as np\n\ndef softmax(s):\n    e = np.exp(s - s.max(axis=-1, keepdims=True))\n    return e / e.sum(axis=-1, keepdims=True)\n\ndef attention(Q, K, V):\n    scores = Q @ K.T / np.sqrt(K.shape[1])\n    poids = softmax(scores)\n    return poids @ V, poids\n```\n\nTrois lignes : comparer, transformer en poids qui font 1, faire la moyenne. On divise par la racine de la taille des clés pour que les scores ne deviennent pas trop grands, sinon le softmax ne garderait qu'un seul mot.\n\n## Un exemple lisible\n\nOn choisit les vecteurs à la main. Première case : « je suis un nom d'animal ». Deuxième case : « je suis un verbe ».\n\n```python\nmots = ['chat', 'dort', 'il']\nK = np.array([[1.0, 0.0], [0.0, 1.0], [0.0, 0.0]])\nQ = np.array([[0.0, 1.0], [1.0, 0.0], [4.0, 0.0]])  # « il » cherche un nom d'animal\nV = np.array([[10.0, 0.0], [0.0, 10.0], [0.0, 0.0]])\n\nsortie, poids = attention(Q, K, V)\nfor m, p in zip(mots, poids):\n    print(f'{m:<5}', dict(zip(mots, p.round(2).tolist())))\nprint('nouveau vecteur de « il » :', sortie[2].round(1))\n```\n\n```text\nchat  {'chat': 0.25, 'dort': 0.5, 'il': 0.25}\ndort  {'chat': 0.5, 'dort': 0.25, 'il': 0.25}\nil    {'chat': 0.89, 'dort': 0.05, 'il': 0.05}\nnouveau vecteur de « il » : [8.9 0.5]\n```\n\n« il » donne la plus grande part de son attention à « chat », et son nouveau vecteur ressemble à celui de « chat ». Dans un vrai modèle, personne n'écrit ces nombres : ils sont appris.\n\n## Ne pas regarder l'avenir\n\nUn modèle qui écrit du texte ne doit pas voir la suite. On masque les mots suivants avant le softmax :\n\n```python\nn = 4\nscores = np.zeros((n, n))\nmasque = np.triu(np.ones((n, n)), k=1).astype(bool)\nscores[masque] = -np.inf\nprint(softmax(scores).round(2))\n```\n\n```text\n[[1.   0.   0.   0.  ]\n [0.5  0.5  0.   0.  ]\n [0.33 0.33 0.33 0.  ]\n [0.25 0.25 0.25 0.25]]\n```\n\nChaque ligne ne répartit son attention que sur les mots déjà écrits.\n\n## Du mécanisme au modèle\n\n- **Plusieurs têtes** : on fait ce calcul plusieurs fois en parallèle, avec des poids différents. L'une peut suivre les pronoms, une autre les accords.\n- **La position** : l'attention seule ignore l'ordre des mots. On ajoute donc une information de position.\n- **Un bloc** : attention, puis petit réseau de neurones, avec des connexions directes. Un **transformeur** empile ces blocs.\n\nLes modèles de langue apprennent en devinant le mot suivant, sur d'immenses quantités de texte.\n\n## Le coût\n\nChaque mot regarde tous les autres. Un texte deux fois plus long demande quatre fois plus de poids d'attention. C'est l'une des raisons pour lesquelles la longueur de texte acceptée est limitée.\n\n## À toi\n\nDans l'exemple, remplace `4.0` par `1.0`, puis par `10.0`. Comment change la répartition de « il » ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Dans « Le chat dort car il est fatigué », que permet l'attention pour « il » ?",
       "choix": [
        "De le supprimer",
        "De regarder surtout « chat »"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Chaque mot pondère les autres. Un poids fort sur « chat » donne à « il » son sens."
      },
      {
       "genre": "nombre",
       "enonce": "Pour un texte de 100 mots, combien de poids calcule une tête d'attention, si chaque mot regarde tous les mots ?",
       "choix": [],
       "reponse": 10000,
       "tolerance": 0,
       "corrige": "100 × 100 = 10000. Doubler la longueur multiplie ce nombre par quatre."
      },
      {
       "genre": "code",
       "enonce": "Calcule la sortie d'attention pour une requête : scores par produit scalaire, softmax, puis moyenne pondérée des valeurs.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom math import exp, sqrt\n\ndef attention(q, cles, valeurs):\n    s = [sum(a * b for a, b in zip(q, c)) / sqrt(len(q)) for c in cles]\n    e = [exp(x) for x in s]\n    return sum(x / sum(e) * v for x, v in zip(e, valeurs))\n\nprint(attention([1, 0], [[0, 1], [0, 2]], [10, 20]))  # 15.0\n```\nLes deux scores valent 0 : les poids sont égaux et la sortie est la moyenne."
      }
     ],
     "videos": [
      {
       "titre": "Comment marche ChatGPT ? (Cyril Letrouit)",
       "auteur": "VideoDiMath",
       "url": "https://www.youtube.com/watch?v=Boo_XLxQMlI"
      },
      {
       "titre": "Attention Décortiquée : Ce Qui Se Passe Vraiment dans Q × K × V",
       "auteur": "Projets IA",
       "url": "https://www.youtube.com/watch?v=yFFcuT1sK_Y"
      }
     ]
    },
    {
     "id": "adapter-un-modele-preentraine",
     "titre": "Adapter un modèle préentraîné",
     "minutes": 32,
     "fichier": "cours/09-texte-et-modeles-de-langue/03-adapter-un-modele-preentraine.md",
     "texte": "## Ne pas repartir de zéro\n\nUn grand modèle a déjà appris des régularités utiles sur des millions d'exemples. Avec quelques centaines des tiens, tu lui apprends ta tâche. C'est l'**apprentissage par transfert**.\n\n## Le principe, en petit\n\nEntraînons un réseau à reconnaître les dix chiffres sur 1000 images. Puis changeons de question : le chiffre est-il pair ou impair ? Et cette fois, on n'a que quelques exemples étiquetés.\n\n```python\nimport numpy as np\nfrom sklearn.datasets import load_digits\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.neural_network import MLPClassifier\n\nX, y = load_digits(return_X_y=True)\nX = X / 16\nbase = MLPClassifier((64,), learning_rate_init=0.005, max_iter=300, random_state=0).fit(X[:1000], y[:1000])\n\ndef caracteristiques(X):\n    return np.maximum(0, X @ base.coefs_[0] + base.intercepts_[0])\n\nprint(caracteristiques(X[:1]).shape)\n```\n\n```text\n(1, 64)\n```\n\n`caracteristiques` est la première partie du réseau, sans sa sortie. Elle transforme 64 pixels en 64 nouvelles variables, et on ne la modifie plus : elle est **gelée**.\n\n```python\nX_neuf, impair = X[1000:], y[1000:] % 2\nalea = np.random.default_rng(0)\n\nfor n in (10, 30, 100):\n    brut, transfert = [], []\n    for _ in range(30):\n        ordre = alea.permutation(len(impair))\n        app, test = ordre[:n], ordre[n:]\n        for liste, f in ((brut, lambda a: a), (transfert, caracteristiques)):\n            m = LogisticRegression(max_iter=2000).fit(f(X_neuf[app]), impair[app])\n            liste.append(m.score(f(X_neuf[test]), impair[test]))\n    print(n, 'exemples | pixels bruts', round(np.mean(brut), 3), '| transfert', round(np.mean(transfert), 3))\n```\n\n```text\n10 exemples | pixels bruts 0.699 | transfert 0.776\n30 exemples | pixels bruts 0.837 | transfert 0.868\n100 exemples | pixels bruts 0.887 | transfert 0.914\n```\n\nLe réseau n'a jamais appris ce qu'est un nombre pair. Mais ses variables décrivent déjà bien les chiffres, et la nouvelle question devient plus facile. Le gain est le plus grand quand les exemples sont rares, puis il diminue.\n\nIl n'est pas automatique : si la nouvelle tâche ressemble peu à l'ancienne, le transfert peut même faire moins bien que les données brutes. Compare toujours aux deux.\n\n## Avec un vrai modèle de langue\n\nÀ faire sur ton ordinateur ou dans un notebook en ligne, après `pip install torch transformers`. Le modèle, CamemBERT, a été entraîné sur du français. Le premier lancement le télécharge.\n\n```python local\nimport torch\nfrom transformers import AutoModelForSequenceClassification, AutoTokenizer\n\nnom = 'camembert-base'\ndecoupeur = AutoTokenizer.from_pretrained(nom)\nmodele = AutoModelForSequenceClassification.from_pretrained(nom, num_labels=2)\n\ntextes = ['Livraison rapide, je recommande', 'Très déçu, produit cassé']\nlot = decoupeur(textes, padding=True, truncation=True, return_tensors='pt')\nprint(modele(**lot).logits.shape)  # torch.Size([2, 2])\n```\n\nLe **découpeur** transforme le texte en morceaux de mots, puis en numéros. Utilise toujours celui du modèle. À ce stade, les réponses sont au hasard : la dernière couche est neuve.\n\n## Entraîner la fin seulement\n\n```python local\nfor p in modele.parameters():\n    p.requires_grad = False\nfor p in modele.classifier.parameters():\n    p.requires_grad = True\n\netiquettes = torch.tensor([1, 0])\noptimiseur = torch.optim.AdamW(modele.classifier.parameters(), lr=1e-3)\nfor etape in range(20):\n    perte = modele(**lot, labels=etiquettes).loss\n    optimiseur.zero_grad()\n    perte.backward()\n    optimiseur.step()\nprint(perte.item())\n```\n\nDeux exemples suffisent pour voir la mécanique, pas pour obtenir un bon modèle.\n\n## Trois niveaux d'adaptation\n\n- **Dernière couche seule** : rapide, peu gourmand. Commence par là.\n- **Tout le modèle, avec un petit pas** comme 0,00002 : souvent meilleur, mais plus lourd. Un grand pas effacerait ce qu'il savait.\n- **Quelques petites matrices ajoutées** : c'est l'idée de LoRA. Le modèle reste gelé et on entraîne très peu de paramètres.\n\n## Avant d'adapter\n\nEssaie d'abord plus simple : une régression logistique sur des mots, ou un modèle de langue à qui tu donnes une bonne consigne. Vérifie aussi la licence du modèle : tous ne permettent pas le même usage.\n\n## À toi\n\nDans l'exemple des chiffres, entraîne la base sur seulement 100 images. Le transfert aide-t-il encore ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Tu as 300 textes annotés. Que choisir ?",
       "choix": [
        "Entraîner un modèle de langue depuis zéro",
        "Partir d'un modèle préentraîné"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Il connaît déjà la langue. Tes 300 exemples servent seulement à lui apprendre ta tâche."
      },
      {
       "genre": "qcm",
       "enonce": "Quel pas d'apprentissage pour adapter ce modèle ?",
       "choix": [
        "Petit, par exemple 0,00002",
        "Grand, par exemple 0,1"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Un grand pas effacerait en quelques étapes ce que le modèle savait déjà."
      },
      {
       "genre": "code",
       "enonce": "Gèle toutes les couches d'un modèle PyTorch sauf la dernière, nommée `modele.classifier`.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python local\nfor p in modele.parameters():\n    p.requires_grad = False\nfor p in modele.classifier.parameters():\n    p.requires_grad = True\n```\nL'entraînement devient bien plus léger. Si le score plafonne, dégèle ensuite les dernières couches."
      }
     ],
     "videos": [
      {
       "titre": "Analyse de sentiments avec un modèle Machine Learning pré-entraîné de Hugging Face",
       "auteur": "J.A DATATECH CONSULTING",
       "url": "https://www.youtube.com/watch?v=47luwoizXKs"
      }
     ]
    },
    {
     "id": "projet-classer-des-avis-clients",
     "titre": "Projet : classer des avis clients",
     "minutes": 38,
     "fichier": "cours/09-texte-et-modeles-de-langue/04-projet-classer-des-avis-clients.md",
     "texte": "## Le but\n\nSavoir si un avis est positif ou négatif, comprendre où le modèle se trompe, et l'améliorer sans changer d'algorithme.\n\n## Les avis\n\nOn fabrique des avis à partir de modèles de phrases, avec un piège volontaire : la négation.\n\n```python\nimport random\n\nrandom.seed(1)\nsujets = ['le produit', 'la livraison', 'le service', 'la qualité', 'l\\'emballage', 'ce casque', 'la batterie']\nbien = ['pratique', 'solide', 'rapide', 'impeccable', 'agréable', 'efficace']\nmal = ['fragile', 'médiocre', 'inutilisable', 'horrible', 'pénible', 'minable']\n\ndef avis():\n    s = random.choice(sujets)\n    if random.random() < 0.5:\n        return random.choice([\n            (f'{s} est {random.choice(bien)}', 1),\n            (f'{s} est {random.choice(mal)}', 0)])\n    return random.choice([\n        (f'{s} n\\'est pas {random.choice(mal)}', 1),\n        (f'{s} n\\'est pas {random.choice(bien)}', 0)])\n\ndonnees = [avis() for _ in range(800)]\ntextes = [t for t, _ in donnees]\ny = [e for _, e in donnees]\nfor t, e in donnees[:4]:\n    print(e, t)\n```\n\n```text\n1 la livraison n'est pas fragile\n0 la qualité n'est pas efficace\n0 la batterie est fragile\n0 la qualité n'est pas efficace\n```\n\n## Découper sans tricher\n\nLes mêmes phrases reviennent plusieurs fois. Avec un découpage au hasard, le modèle retrouverait au test des avis déjà vus. On groupe donc par phrase.\n\n```python\nfrom sklearn.model_selection import GroupShuffleSplit\n\nprint(len(set(textes)), 'phrases différentes sur', len(textes))\napp, test = next(GroupShuffleSplit(1, test_size=0.3, random_state=0).split(textes, y, groups=textes))\nT_app, y_app = [textes[i] for i in app], [y[i] for i in app]\nT_test, y_test = [textes[i] for i in test], [y[i] for i in test]\n```\n\n```text\n165 phrases différentes sur 800\n```\n\n## Compter les mots\n\n```python\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\nsimple = make_pipeline(TfidfVectorizer(), LogisticRegression())\nsimple.fit(T_app, y_app)\nprint('mots seuls :', round(simple.score(T_test, y_test), 3))\n```\n\n```text\nmots seuls : 0.391\n```\n\nC'est même pire que de répondre à pile ou face. « pratique » apparaît autant dans des avis positifs que dans « n'est pas pratique ». Pris un par un, les mots ne disent presque rien.\n\n## Regarder les erreurs\n\n```python\npred = simple.predict(T_test)\nerreurs = [(t, v) for t, v, p in zip(T_test, y_test, pred) if v != p]\nfor t, v in erreurs[:5]:\n    print('vrai', v, '|', t)\nprint('part d\\'erreurs avec négation :', round(sum(' pas ' in t for t, _ in erreurs) / len(erreurs), 2))\n```\n\n```text\nvrai 1 | le service est pratique\nvrai 1 | la qualité n'est pas horrible\nvrai 1 | le service n'est pas pénible\nvrai 1 | la qualité n'est pas minable\nvrai 1 | la batterie est pratique\npart d'erreurs avec négation : 0.41\n```\n\nLire vingt erreurs apprend souvent plus que relancer vingt réglages.\n\n## Ajouter les paires de mots\n\n```python\npaires = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression(C=10))\npaires.fit(T_app, y_app)\nprint('mots et paires :', round(paires.score(T_test, y_test), 3))\n\nfor t in ('le produit est pratique', 'le produit n\\'est pas pratique', 'la batterie n\\'est pas fragile'):\n    print(paires.predict_proba([t])[0, 1].round(2), t)\n```\n\n```text\nmots et paires : 1.0\n0.96 le produit est pratique\n0.07 le produit n'est pas pratique\n0.95 la batterie n'est pas fragile\n```\n\n« pas pratique » devient une variable à part entière, et le modèle peut apprendre qu'elle est négative.\n\n## La limite\n\n```python\nfor t in ('je ne dirais pas que ce casque soit pratique', 'une merveille', 'génial, il casse au bout de deux jours'):\n    print(paires.predict_proba([t])[0, 1].round(2), t)\n```\n\n```text\n0.54 je ne dirais pas que ce casque soit pratique\n0.51 une merveille\n0.51 génial, il casse au bout de deux jours\n```\n\nDans la première phrase, la négation est trop loin du mot. « merveille » n'a jamais été vu, et la troisième phrase est ironique : le modèle n'en sait rien. C'est là qu'un modèle de langue préentraîné, comme dans la leçon précédente, prend l'avantage.\n\n## Pour aller plus loin\n\n- Ajoute une troisième classe, « mitigé », avec des phrases comme « le produit est solide mais la livraison est lente ».\n- Récupère de vrais avis en français, comme le jeu « Allociné », et compare cette chaîne à CamemBERT.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Quel avis risque de tromper un modèle qui compte seulement les mots ?",
       "choix": [
        "Très bon produit",
        "Pas bon du tout"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Il voit « bon » sans tenir compte de « pas ». Les paires de mots ou un modèle de langue corrigent cela."
      },
      {
       "genre": "nombre",
       "enonce": "Sur 80 avis négatifs, le modèle en retrouve 68. Quel est son rappel sur les négatifs, en pour cent ?",
       "choix": [],
       "reponse": 85,
       "tolerance": 0,
       "corrige": "68 / 80 = 85 %."
      },
      {
       "genre": "code",
       "enonce": "Transforme un texte en paires de mots consécutifs.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\ndef paires(texte):\n    mots = texte.lower().split()\n    return [' '.join(p) for p in zip(mots, mots[1:])]\n\nprint(paires('Pas bon du tout'))  # ['pas bon', 'bon du', 'du tout']\n```\nAvec scikit-learn : `TfidfVectorizer(ngram_range=(1, 2))`."
      }
     ],
     "videos": [
      {
       "titre": "Sentiment Analysis en NLP (Hugging Face / Transformers)",
       "auteur": "MASTER 2 SISE DATA SCIENCE",
       "url": "https://www.youtube.com/watch?v=Seqxhwv7I6U"
      },
      {
       "titre": "L'analyse des sentiments en 3 LIGNES avec les modèles pré-entraînés | hugging face transformers",
       "auteur": "H2ES INSTITUTE",
       "url": "https://www.youtube.com/watch?v=oEoAEcqMemc"
      }
     ]
    }
   ]
  },
  {
   "titre": "Mettre en ligne",
   "resume": "Sortir le modèle du notebook et le garder en bonne santé.",
   "lecons": [
    {
     "id": "sauvegarder-et-versionner-un-modele",
     "titre": "Sauvegarder et versionner un modèle",
     "minutes": 16,
     "fichier": "cours/10-mettre-en-ligne/01-sauvegarder-et-versionner-un-modele.md",
     "texte": "## Un modèle est un fichier\n\nL'entraînement peut durer des heures. On sauvegarde le résultat pour le réutiliser, ailleurs et plus tard, sans recommencer.\n\n```python\nimport joblib\nimport numpy as np\nfrom sklearn.datasets import load_wine\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nX, y = load_wine(return_X_y=True)\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=0, stratify=y)\nmodele = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)\nscore = modele.score(X_test, y_test)\n\njoblib.dump(modele, 'modele_v1.joblib')\nrelu = joblib.load('modele_v1.joblib')\nprint('mêmes réponses :', np.array_equal(modele.predict(X_test), relu.predict(X_test)))\n```\n\n```text\nmêmes réponses : True\n```\n\nOn sauvegarde **tout le pipeline**. Avec le classeur seul, il faudrait refaire la normalisation à la main, au risque de se tromper.\n\n## La fiche du modèle\n\nDans six mois, « modele_final_v2_bon.joblib » ne te dira rien. Écris à côté ce qu'il faut pour comprendre et refaire :\n\n```python\nimport hashlib\nimport json\nimport platform\nfrom datetime import date\nimport sklearn\n\nfiche = {\n    'version': 1,\n    'date': str(date.today()),\n    'score_test': round(score, 3),\n    'lignes_entrainement': len(X_train),\n    'empreinte_donnees': hashlib.sha256(X.tobytes() + y.tobytes()).hexdigest()[:12],\n    'python': platform.python_version(),\n    'sklearn': sklearn.__version__,\n}\nwith open('modele_v1.json', 'w') as f:\n    json.dump(fiche, f, indent=2)\nprint(sorted(fiche))\n```\n\n```text\n['date', 'empreinte_donnees', 'lignes_entrainement', 'python', 'score_test', 'sklearn', 'version']\n```\n\nL'**empreinte** change dès qu'une seule valeur change dans les données. Elle permet de vérifier que deux modèles ont bien appris sur le même fichier.\n\n## Vérifier à l'ouverture\n\n```python\ndef charger(nom):\n    with open(nom + '.json') as f:\n        fiche = json.load(f)\n    if fiche['sklearn'] != sklearn.__version__:\n        raise RuntimeError(f\"Modèle créé avec scikit-learn {fiche['sklearn']}, version actuelle {sklearn.__version__}\")\n    return joblib.load(nom + '.joblib')\n\nprint(type(charger('modele_v1')).__name__)\n```\n\n```text\nPipeline\n```\n\nUn fichier joblib n'est garanti qu'avec la version qui l'a créé. Mieux vaut un refus clair qu'une réponse fausse.\n\n## Attention à la sécurité\n\nOuvrir un fichier joblib ou pickle peut **exécuter du code**. N'ouvre jamais celui d'un inconnu. Pour échanger des modèles, des formats comme ONNX ou `skops` sont conçus pour limiter ce risque.\n\n## Que mettre dans Git ?\n\n- **Oui** : le code, `requirements.txt`, les fiches JSON.\n- **Non** : les données personnelles et les mots de passe, jamais.\n- **À part** : les gros fichiers de données et de modèles. Git LFS, DVC ou un espace de stockage s'en chargent.\n\nNe remplace pas un ancien modèle : crée `modele_v2`. Si le nouveau déçoit, tu pourras revenir en arrière en une minute.\n\n## À toi\n\nChange la valeur `X[0, 0]`, recalcule l'empreinte et compare-la à celle de la fiche.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Que faut-il garder avec le fichier du modèle ?",
       "choix": [
        "Rien d'autre",
        "La version des bibliothèques, les données utilisées et le score"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Sans cela, impossible de le reproduire, ni de savoir si le suivant est meilleur."
      },
      {
       "genre": "qcm",
       "enonce": "Peut-on ouvrir sans risque un fichier joblib trouvé sur internet ?",
       "choix": [
        "Oui",
        "Non, il peut exécuter du code"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Les formats pickle et joblib peuvent lancer n'importe quel code à l'ouverture. N'ouvre que les tiens."
      },
      {
       "genre": "code",
       "enonce": "Sauvegarde un modèle avec joblib, et à côté un fichier JSON avec la date, le score et la version de scikit-learn.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nimport json\nfrom datetime import date\nimport joblib\nimport sklearn\n\njoblib.dump(modele, 'modele_v1.joblib')\ninfos = {'date': str(date.today()), 'score': score, 'sklearn': sklearn.__version__}\nwith open('modele_v1.json', 'w') as f:\n    json.dump(infos, f)\n```"
      }
     ],
     "videos": []
    },
    {
     "id": "l-exposer-derriere-une-api",
     "titre": "L'exposer derrière une API",
     "minutes": 28,
     "fichier": "cours/10-mettre-en-ligne/02-l-exposer-derriere-une-api.md",
     "texte": "## Rendre le modèle utilisable\n\nUn site ou une application ne peut pas ouvrir ton notebook. Une **API** est un programme qui attend des questions sur le réseau et renvoie des réponses. On lui envoie une surface, elle répond un prix.\n\n## Préparer un petit modèle\n\n```python\nimport joblib\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\n\nalea = np.random.default_rng(21)\nsurface = alea.uniform(15, 150, 300).reshape(-1, 1)\nprix = 3000 * surface[:, 0] + 20000 + alea.normal(0, 15000, 300)\nmodele = LinearRegression().fit(surface, prix)\njoblib.dump(modele, 'modele_v1.joblib')\nprint(modele.predict([[50]]).round(-2))\n```\n\n```text\n[171900.]\n```\n\n## Vérifier les entrées d'abord\n\nLe modèle répond toujours, même à une question absurde :\n\n```python\nprint('surface −20 :', modele.predict([[-20]])[0].round())\nprint('surface 9000 :', modele.predict([[9000]])[0].round())\n\ndef predire(donnees):\n    s = donnees.get('surface')\n    if isinstance(s, bool) or not isinstance(s, (int, float)):\n        return 422, 'surface doit être un nombre'\n    if not 10 <= s <= 200:\n        return 422, 'surface doit être comprise entre 10 et 200 m²'\n    return 200, {'prix': round(float(modele.predict([[s]])[0]))}\n\nfor essai in ({'surface': 50}, {'surface': -20}, {'surface': 'grande'}, {}):\n    print(essai, '→', predire(essai))\n```\n\n```text\nsurface −20 : -38519.0\nsurface 9000 : 27072928.0\n{'surface': 50} → (200, {'prix': 171880})\n{'surface': -20} → (422, 'surface doit être comprise entre 10 et 200 m²')\n{'surface': 'grande'} → (422, 'surface doit être un nombre')\n{} → (422, 'surface doit être un nombre')\n```\n\nLes limites viennent des données d'entraînement : au-delà, le modèle extrapole à l'aveugle. Un refus clair vaut mieux qu'un prix faux.\n\n## La vraie API, avec FastAPI\n\nÀ lancer sur ton ordinateur, après `pip install \"fastapi[standard]\" joblib scikit-learn`. Enregistre ce code dans `main.py`, à côté du fichier du modèle.\n\n```python local\nimport joblib\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nmodele = joblib.load('modele_v1.joblib')  # une seule fois, au démarrage\n\nclass Logement(BaseModel):\n    surface: float = Field(ge=10, le=200)\n\n@app.get('/sante')\ndef sante():\n    return {'etat': 'ok', 'version': 1}\n\n@app.post('/predire')\ndef predire(l: Logement):\n    prix = modele.predict([[l.surface]])[0]\n    return {'prix': round(float(prix)), 'version': 1}\n```\n\nFastAPI refuse tout seul les entrées qui ne respectent pas `Logement`. Renvoyer la version du modèle aide à comprendre, plus tard, d'où venait une réponse.\n\n## La lancer et l'interroger\n\n```bash\nfastapi dev main.py\n```\n\nPuis, dans un autre terminal :\n\n```bash\ncurl -X POST http://127.0.0.1:8000/predire -H \"Content-Type: application/json\" -d '{\"surface\": 50}'\n```\n\nOuvre aussi `http://127.0.0.1:8000/docs` : FastAPI y génère une page pour essayer chaque route.\n\n## Avant de l'ouvrir au monde\n\n- **Protéger** : une clé d'accès, une limite du nombre d'appels, une connexion chiffrée.\n- **Noter** : garder les entrées, la réponse et la version, sans données personnelles inutiles.\n- **Emballer** : un conteneur Docker fige Python et les bibliothèques.\n- **Tester** : une entrée normale, une limite, une entrée absurde, à chaque changement.\n\nEt demande-toi si une API est nécessaire. Pour une liste de clients à appeler chaque lundi, un script lancé une fois par semaine suffit.\n\n## À toi\n\nAjoute à la fonction `predire` une entrée `quartier`, qui doit faire partie d'une liste connue. Que réponds-tu si elle manque ?",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Où charger le modèle ?",
       "choix": [
        "Une fois, au démarrage de l'API",
        "À chaque requête"
       ],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Le charger à chaque appel rendrait chaque réponse très lente."
      },
      {
       "genre": "qcm",
       "enonce": "L'utilisateur envoie une surface de −20. Que doit faire l'API ?",
       "choix": [
        "Prédire quand même",
        "Refuser avec un message clair"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Le modèle répondrait n'importe quoi avec assurance. On vérifie les entrées avant de prédire."
      },
      {
       "genre": "code",
       "enonce": "Écris une API FastAPI avec une route `/predire` qui reçoit une surface strictement positive et renvoie un prix.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python local\nimport joblib\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nmodele = joblib.load('modele_v1.joblib')\n\nclass Logement(BaseModel):\n    surface: float = Field(gt=0)\n\n@app.post('/predire')\ndef predire(l: Logement):\n    return {'prix': float(modele.predict([[l.surface]])[0])}\n```"
      }
     ],
     "videos": [
      {
       "titre": "Comment déployer votre modèle de Machine Learning avec FastAPI ?",
       "auteur": "J.A DATATECH CONSULTING",
       "url": "https://www.youtube.com/watch?v=rO56OePQhhg"
      }
     ]
    },
    {
     "id": "surveiller-la-derive",
     "titre": "Surveiller la dérive",
     "minutes": 20,
     "fichier": "cours/10-mettre-en-ligne/03-surveiller-la-derive.md",
     "texte": "## Le monde change, pas le modèle\n\nUn modèle garde la photo du monde de son entraînement. Les prix montent, les habitudes changent, un capteur est remplacé. Aucune erreur ne s'affiche : les réponses deviennent simplement moins bonnes.\n\n## Deux sortes de changement\n\n- **Les entrées changent** : tes nouveaux clients sont plus jeunes que ceux de l'entraînement.\n- **Le lien change** : mêmes clients, mais ils ne réagissent plus pareil. C'est plus grave, car le modèle a appris une règle devenue fausse.\n\n## Le voir sur un exemple\n\n```python\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\n\nalea = np.random.default_rng(22)\ndef mois(n, age_moyen, effet):\n    age = alea.normal(age_moyen, 12, n)\n    return age.reshape(-1, 1), effet * age + 20 + alea.normal(0, 8, n)\n\nX0, y0 = mois(2000, 40, 1.0)\nmodele = LinearRegression().fit(X0, y0)\n\nfor nom, age, effet in (('comme avant', 40, 1.0), ('clients plus âgés', 52, 1.0), ('comportement changé', 40, 1.4)):\n    X, y = mois(1000, age, effet)\n    print(f'{nom:<20} erreur {np.abs(y - modele.predict(X)).mean():.1f} | âge moyen {X.mean():.0f}')\n```\n\n```text\ncomme avant          erreur 6.2 | âge moyen 40\nclients plus âgés    erreur 6.3 | âge moyen 52\ncomportement changé  erreur 16.2 | âge moyen 40\n```\n\nLe deuxième cas change les entrées sans abîmer les réponses. Le troisième les abîme beaucoup, alors que l'âge moyen n'a pas bougé. Surveiller les entrées est utile, mais ne remplace pas la vérification des réponses.\n\n## Mesurer un changement d'entrées\n\nUne moyenne ne voit pas tout. L'indice **PSI** compare deux répartitions, tranche par tranche :\n\n```python\ndef psi(reference, nouvelles, tranches=10):\n    bornes = np.quantile(reference, np.linspace(0, 1, tranches + 1)[1:-1])\n    a = np.bincount(np.searchsorted(bornes, reference), minlength=tranches) / len(reference)\n    b = np.bincount(np.searchsorted(bornes, nouvelles), minlength=tranches) / len(nouvelles)\n    a, b = a.clip(1e-4), b.clip(1e-4)\n    return ((b - a) * np.log(b / a)).sum()\n\nref = X0[:, 0]\nprint('même public      ', psi(ref, alea.normal(40, 12, 1000)).round(3))\nprint('un peu plus âgé  ', psi(ref, alea.normal(45, 12, 1000)).round(3))\nprint('nettement plus âgé', psi(ref, alea.normal(52, 12, 1000)).round(3))\nprint('même moyenne, plus étalé', psi(ref, alea.normal(40, 20, 1000)).round(3))\n```\n\n```text\nmême public       0.017\nun peu plus âgé   0.15\nnettement plus âgé 0.964\nmême moyenne, plus étalé 0.285\n```\n\nUn usage courant : sous 0,1, rien à signaler ; entre 0,1 et 0,25, à regarder ; au-delà, à comprendre. Ce sont des repères, pas des lois.\n\n## Un tableau de surveillance\n\n```python\ndef controle(reference, nouvelles):\n    p = psi(reference, nouvelles)\n    vides = np.isnan(nouvelles).mean()\n    if vides > 0.05 or p > 0.25:\n        return 'ALERTE'\n    return 'à regarder' if p > 0.1 else 'ok'\n\nfor semaine, age in enumerate((40, 41, 44, 47, 52), 1):\n    print('semaine', semaine, controle(ref, alea.normal(age, 12, 800)))\n```\n\n```text\nsemaine 1 ok\nsemaine 2 ok\nsemaine 3 à regarder\nsemaine 4 ALERTE\nsemaine 5 ALERTE\n```\n\nSurveille au minimum : la part de valeurs manquantes, la répartition des entrées, la répartition des **prédictions**, et l'erreur réelle dès que les vraies réponses arrivent.\n\n## Quand l'alerte sonne\n\n- Vérifie d'abord les données : une unité modifiée ou une colonne vide est plus fréquente qu'un vrai changement du monde.\n- Compare le modèle à la référence simple sur les données récentes.\n- Réentraîne si nécessaire, puis valide sur la période la plus récente avant de remplacer.\n- Garde l'ancien modèle prêt à revenir.\n\n## À toi\n\nDans `controle`, ajoute une alerte si la moyenne des prédictions du modèle s'éloigne de plus de 10 % de celle du départ.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Les clients changent, mais tu ne connais pas encore les vraies réponses. Que surveiller ?",
       "choix": [
        "L'exactitude",
        "La répartition des entrées et des prédictions"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "Elle se mesure tout de suite, alors que l'exactitude demande d'attendre les vraies réponses."
      },
      {
       "genre": "nombre",
       "enonce": "L'âge moyen passe de 40 à 46 ans, avec un écart type de 12 à l'entraînement. De combien d'écarts types a-t-il bougé ?",
       "choix": [],
       "reponse": 0.5,
       "tolerance": 0.001,
       "corrige": "(46 − 40) / 12 = 0,5."
      },
      {
       "genre": "code",
       "enonce": "Écris une alerte qui se déclenche si la moyenne des nouvelles valeurs s'éloigne de plus de 0,3 écart type de celle d'entraînement.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "```python\nfrom statistics import mean, pstdev\n\ndef derive(reference, nouvelles, limite=0.3):\n    return abs(mean(nouvelles) - mean(reference)) / pstdev(reference) > limite\n\nprint(derive([30, 40, 50], [41, 39, 40]))  # False\nprint(derive([30, 40, 50], [50, 52, 48]))  # True\n```"
      }
     ],
     "videos": [
      {
       "titre": "Comment détecter la dérive des données lors de la formation d'un modèle Machine Learning ?",
       "auteur": "J.A DATATECH CONSULTING",
       "url": "https://www.youtube.com/watch?v=k2CjEy9BcWQ"
      },
      {
       "titre": "CPMAI - Module 6 - 6.4 Dérive des données vs Concept Drift et test KS",
       "auteur": "François R. JOLY",
       "url": "https://www.youtube.com/watch?v=bdR_3UqbrtQ"
      }
     ]
    },
    {
     "id": "projet-final-ton-modele-de-bout-en-bout",
     "titre": "Projet final : ton modèle, de bout en bout",
     "minutes": 60,
     "fichier": "cours/10-mettre-en-ligne/04-projet-final-ton-modele-de-bout-en-bout.md",
     "texte": "## Le but\n\nRéunir tout ce que tu as appris dans un seul projet, propre et montrable. Voici un exemple complet et court. Ensuite, tu referas le parcours avec **ton** sujet.\n\n## 1. La décision\n\nUn service de santé suit des patients diabétiques. Il veut savoir chez qui la maladie risque de progresser le plus dans l'année, pour proposer un suivi rapproché. Les données viennent d'une étude réelle, fournie avec scikit-learn : 442 patients, 10 mesures.\n\nLa décision fixe tout le reste : on prédit un score de progression, et une erreur se lit dans l'unité de ce score. C'est un exercice, pas un outil médical.\n\n```python\nimport numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_diabetes(return_X_y=True, as_frame=True, scaled=False)\nX_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\nprint(X_reste.shape, X_test.shape)\nprint(X_reste.isna().sum().sum(), 'valeur manquante')\nprint('score de progression : de', y_reste.min(), 'à', y_reste.max(), '| médiane', y_reste.median())\n```\n\n```text\n(353, 10) (89, 10)\n0 valeur manquante\nscore de progression : de 25.0 à 346.0 | médiane 139.0\n```\n\nLe test est mis de côté tout de suite. On n'y touche plus avant l'étape 4.\n\n## 2. La référence\n\n```python\nfrom sklearn.dummy import DummyRegressor\nfrom sklearn.model_selection import cross_val_score\n\ndef erreur(modele):\n    s = -cross_val_score(modele, X_reste, y_reste, cv=5, scoring='neg_mean_absolute_error')\n    return f'{s.mean():.1f} ± {s.std():.1f}'\n\nprint('toujours la médiane :', erreur(DummyRegressor(strategy='median')))\n```\n\n```text\ntoujours la médiane : 66.7 ± 3.3\n```\n\n## 3. Comparer peu de modèles, proprement\n\n```python\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.linear_model import RidgeCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\ncandidats = {\n    'linéaire régularisé': make_pipeline(StandardScaler(), RidgeCV(np.logspace(-2, 3, 12))),\n    'forêt': RandomForestRegressor(200, min_samples_leaf=5, random_state=0),\n}\nfor nom, m in candidats.items():\n    print(nom, ':', erreur(m))\n```\n\n```text\nlinéaire régularisé : 44.1 ± 1.6\nforêt : 45.6 ± 2.2\n```\n\nLes deux battent la référence. Quand ils sont proches, on garde le modèle linéaire : plus simple, plus rapide, plus facile à expliquer.\n\n## 4. Le test, une fois\n\n```python\nfrom sklearn.metrics import mean_absolute_error\n\nfinal = candidats['linéaire régularisé'].fit(X_reste, y_reste)\npred = final.predict(X_test)\nprint('erreur sur le test :', round(mean_absolute_error(y_test, pred), 1))\n\nrisque = np.argsort(-pred)[:20]\nprint('progression moyenne : 20 patients choisis', round(y_test.iloc[risque].mean()), '| ensemble', round(y_test.mean()))\n```\n\n```text\nerreur sur le test : 46.1\nprogression moyenne : 20 patients choisis 198 | ensemble 154\n```\n\nLa dernière ligne répond à la vraie question : les patients désignés progressent-ils plus que les autres ?\n\n## 5. Sauvegarder avec sa fiche\n\n```python\nimport json\nimport joblib\nimport sklearn\n\njoblib.dump(final, 'progression_v1.joblib')\nfiche = {\n    'decision': 'proposer un suivi rapproché à 20 patients',\n    'donnees': '442 patients, étude publiée en 2004',\n    'reference': 'médiane',\n    'erreur_test': round(mean_absolute_error(y_test, pred), 1),\n    'limites': 'petite étude ancienne, un seul lieu ; ne remplace pas un avis médical',\n    'surveillance': 'répartition des entrées chaque mois, erreur réelle chaque année',\n    'sklearn': sklearn.__version__,\n}\nprint(json.dumps(fiche, ensure_ascii=False, indent=2)[:160], '...')\n```\n\n```text\n{\n  \"decision\": \"proposer un suivi rapproché à 20 patients\",\n  \"donnees\": \"442 patients, étude publiée en 2004\",\n  \"reference\": \"médiane\",\n  \"erreur_test\": 46.1 ...\n```\n\n## À toi : ton projet\n\nChoisis une question qui t'intéresse, avec des données que tu as le droit d'utiliser. Des sources publiques : [data.gouv.fr](https://www.data.gouv.fr/), [Kaggle](https://www.kaggle.com/datasets) ou [UCI](https://archive.ics.uci.edu/).\n\n- Écris la décision en une phrase, avant d'ouvrir le fichier.\n- Regarde les données et note trois surprises.\n- Mets le test de côté.\n- Mesure une référence simple.\n- Construis un pipeline, compare deux ou trois modèles.\n- Teste une seule fois.\n- Écris la fiche, limites comprises.\n- Mets le tout sur GitHub, avec un README qui montre le résultat dès les premières lignes.\n\n## Est-il montrable ?\n\n- Quelqu'un d'autre peut-il relancer ton code avec le README ?\n- Dis-tu clairement de combien tu bats la référence ?\n- Les limites sont-elles écrites ?\n- Aucune donnée personnelle, aucun mot de passe dans le dépôt ?\n\nUn petit projet terminé et bien expliqué vaut mieux qu'un grand projet à moitié fait. Bravo d'être arrivé jusqu'ici.",
     "exercices": [
      {
       "genre": "qcm",
       "enonce": "Par quoi commencer ?",
       "choix": [
        "Choisir l'algorithme",
        "Écrire la décision que le modèle doit aider à prendre"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "La décision fixe la mesure d'erreur, les données utiles et le moment où le modèle est assez bon."
      },
      {
       "genre": "qcm",
       "enonce": "Ton modèle fait 2 % de mieux que la référence simple, mais demande un serveur coûteux. Que faire ?",
       "choix": [
        "Le mettre en ligne",
        "Comparer ce gain à ce qu'il coûte"
       ],
       "reponse": 1,
       "tolerance": 0,
       "corrige": "2 % peuvent valoir une fortune ou rien du tout. Seul le calcul le dit."
      },
      {
       "genre": "code",
       "enonce": "Rédige la fiche de ton projet : décision, données, référence simple, mesure, résultat, limites, surveillance.",
       "choix": [],
       "reponse": 0,
       "tolerance": 0,
       "corrige": "Exemple :\n\n- **Décision** : quels clients appeler cette semaine.\n- **Données** : 12 mois d'historique, sans la date de clôture.\n- **Référence** : appeler les clients les plus récents.\n- **Mesure** : départs repérés parmi 100 appels.\n- **Résultat** : comparé à la référence, sur un mois jamais vu.\n- **Limites** : rien sur les clients de moins de 30 jours.\n- **Surveillance** : répartition des entrées chaque semaine."
      }
     ],
     "videos": [
      {
       "titre": "Apprendre le Machine Learning : Que faire maintenant ??? (30/30)",
       "auteur": "Machine Learnia",
       "url": "https://www.youtube.com/watch?v=6ThM6GVSzNI"
      }
     ]
    }
   ]
  }
 ],
 "glossaire": [
  {
   "mot": "Activation",
   "sens": "Fonction appliquée à la sortie d'un neurone. Sans elle, un réseau ne vaut pas mieux qu'une droite.",
   "lecon": "un-neurone-puis-une-couche"
  },
  {
   "mot": "ACP",
   "sens": "Méthode qui résume beaucoup de colonnes en quelques axes, classés par importance.",
   "lecon": "reduire-les-dimensions-avec-l-acp"
  },
  {
   "mot": "API",
   "sens": "Programme qui attend des questions sur le réseau et renvoie des réponses.",
   "lecon": "l-exposer-derriere-une-api"
  },
  {
   "mot": "Arbre de décision",
   "sens": "Modèle qui pose des questions simples l'une après l'autre.",
   "lecon": "construire-un-arbre-de-decision"
  },
  {
   "mot": "Attention",
   "sens": "Calcul qui permet à chaque mot de prendre de l'information chez les autres mots.",
   "lecon": "le-mecanisme-d-attention"
  },
  {
   "mot": "AUC",
   "sens": "Score entre 0,5 (hasard) et 1 (parfait) qui mesure si les cas positifs reçoivent les plus fortes probabilités.",
   "lecon": "que-faire-des-valeurs-manquantes"
  },
  {
   "mot": "Coefficient",
   "sens": "Poids d'une variable dans un modèle linéaire, les autres restant égales.",
   "lecon": "plusieurs-variables-et-ce-que-disent-les-coefficients"
  },
  {
   "mot": "Corrélation",
   "sens": "Nombre de −1 à 1 qui dit si deux variables suivent une droite.",
   "lecon": "lire-un-graphique-avant-de-modeliser"
  },
  {
   "mot": "Dérive",
   "sens": "Changement des données ou du monde qui rend peu à peu un modèle moins bon.",
   "lecon": "surveiller-la-derive"
  },
  {
   "mot": "Descente de gradient",
   "sens": "Méthode d'entraînement : faire de petits pas dans le sens où l'erreur diminue.",
   "lecon": "une-droite-une-erreur-une-descente-de-gradient"
  },
  {
   "mot": "Encodage un-parmi-n",
   "sens": "Une colonne de 0 et de 1 pour chaque valeur d'une catégorie.",
   "lecon": "encoder-des-categories"
  },
  {
   "mot": "Époque",
   "sens": "Un passage complet sur les données d'entraînement.",
   "lecon": "ecrire-une-boucle-d-entrainement-en-pytorch"
  },
  {
   "mot": "Exactitude",
   "sens": "Part de bonnes réponses. Trompeuse quand une classe est rare.",
   "lecon": "precision-rappel-et-matrice-de-confusion"
  },
  {
   "mot": "Forêt aléatoire",
   "sens": "Beaucoup d'arbres différents dont on réunit les réponses.",
   "lecon": "les-forets-aleatoires"
  },
  {
   "mot": "Fuite de données",
   "sens": "Information présente à l'entraînement, mais absente au moment de prédire.",
   "lecon": "les-fuites-de-donnees"
  },
  {
   "mot": "Gini",
   "sens": "Mesure du mélange des classes dans un groupe : 0 quand il n'y en a qu'une.",
   "lecon": "construire-un-arbre-de-decision"
  },
  {
   "mot": "Gradient",
   "sens": "Direction et force avec lesquelles l'erreur augmente quand on change un réglage.",
   "lecon": "une-droite-une-erreur-une-descente-de-gradient"
  },
  {
   "mot": "Gradient boosting",
   "sens": "Suite d'arbres où chacun corrige les erreurs des précédents.",
   "lecon": "le-gradient-boosting"
  },
  {
   "mot": "k-means",
   "sens": "Méthode qui répartit les données en k groupes autour de k centres.",
   "lecon": "regrouper-avec-k-means"
  },
  {
   "mot": "Lot",
   "sens": "Petit paquet d'exemples utilisé pour une étape d'entraînement.",
   "lecon": "ecrire-une-boucle-d-entrainement-en-pytorch"
  },
  {
   "mot": "Matrice de confusion",
   "sens": "Tableau qui croise les vraies classes et les réponses du modèle.",
   "lecon": "precision-rappel-et-matrice-de-confusion"
  },
  {
   "mot": "Paramètre",
   "sens": "Nombre que l'entraînement ajuste tout seul.",
   "lecon": "ce-que-fait-vraiment-un-modele"
  },
  {
   "mot": "Pipeline",
   "sens": "Préparation et modèle attachés ensemble, appliqués toujours de la même façon.",
   "lecon": "tout-assembler-dans-un-pipeline"
  },
  {
   "mot": "Plongement",
   "sens": "Vecteur qui représente un mot, proche de ceux des mots de sens voisin.",
   "lecon": "du-mot-au-vecteur"
  },
  {
   "mot": "Précision",
   "sens": "Parmi les cas signalés, la part de ceux qui l'étaient à raison.",
   "lecon": "precision-rappel-et-matrice-de-confusion"
  },
  {
   "mot": "PSI",
   "sens": "Indice qui compare deux répartitions pour repérer une dérive.",
   "lecon": "surveiller-la-derive"
  },
  {
   "mot": "Rappel",
   "sens": "Parmi les cas à trouver, la part de ceux que le modèle a trouvés.",
   "lecon": "precision-rappel-et-matrice-de-confusion"
  },
  {
   "mot": "Régression",
   "sens": "Prédire un nombre.",
   "lecon": "scikit-learn-entrainer-predire-mesurer"
  },
  {
   "mot": "Régularisation",
   "sens": "Pénalité qui garde les coefficients petits et limite le surapprentissage.",
   "lecon": "voir-et-mesurer-le-surapprentissage"
  },
  {
   "mot": "Rétropropagation",
   "sens": "Calcul de tous les gradients d'un réseau, de la sortie vers l'entrée.",
   "lecon": "la-retropropagation-pas-a-pas"
  },
  {
   "mot": "Seuil",
   "sens": "Probabilité à partir de laquelle on répond oui.",
   "lecon": "choisir-un-seuil-quand-les-erreurs-n-ont-pas-le-meme-cout"
  },
  {
   "mot": "Sigmoïde",
   "sens": "Fonction qui ramène n'importe quel nombre entre 0 et 1.",
   "lecon": "regression-logistique-et-frontiere-de-decision"
  },
  {
   "mot": "Silhouette",
   "sens": "Score qui dit si les groupes trouvés sont bien séparés.",
   "lecon": "regrouper-avec-k-means"
  },
  {
   "mot": "Surapprentissage",
   "sens": "Le modèle retient ses exemples par cœur et se trompe sur les nouveaux.",
   "lecon": "voir-et-mesurer-le-surapprentissage"
  },
  {
   "mot": "Transfert",
   "sens": "Réutiliser un modèle déjà entraîné pour une tâche voisine.",
   "lecon": "adapter-un-modele-preentraine"
  },
  {
   "mot": "Validation croisée",
   "sens": "Faire tourner le rôle de validation entre plusieurs parties des données.",
   "lecon": "la-validation-croisee"
  }
 ]
};
