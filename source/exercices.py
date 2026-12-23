"""Exercices corrigés et vidéos conseillées, rangés par titre de leçon.

Q(énoncé, choix, numéro du bon choix, corrigé)  N(énoncé, réponse, tolérance, corrigé)  C(énoncé, corrigé)
"""


def Q(enonce, choix, bon, corrige):
    return {"genre": "qcm", "enonce": enonce, "choix": choix, "reponse": bon, "tolerance": 0, "corrige": corrige}


def N(enonce, reponse, tolerance, corrige):
    return {"genre": "nombre", "enonce": enonce, "choix": [], "reponse": reponse, "tolerance": tolerance,
            "corrige": corrige}


def C(enonce, corrige):
    return {"genre": "code", "enonce": enonce, "choix": [], "reponse": 0, "tolerance": 0, "corrige": corrige}


EXERCICES = {
# ---------- 1. Les bases ----------
"Ce que fait vraiment un modèle": [
 Q("Que trouve l'entraînement d'un modèle ?", ["Les données", "Les paramètres", "La mesure d'erreur"], 1,
   "Les données et la mesure d'erreur sont choisies par toi. L'entraînement cherche les **paramètres**, comme `a` et `b` dans la droite."),
 N("Le modèle `3 * distance + 3` prédit la durée d'un trajet de 20 km. Quelle durée annonce-t-il, en minutes ?", 63, 0,
   "3 × 20 + 3 = 63 minutes."),
 C("Écris une fonction qui calcule l'erreur absolue moyenne d'une droite : la moyenne des écarts, sans signe et sans carré. Teste-la avec `a=1, b=0`.",
   "```\ntrajets = [(2, 9), (5, 18), (10, 33)]\n\ndef erreur_absolue(a, b):\n    return sum(abs(a * d + b - m) for d, m in trajets) / len(trajets)\n\nprint(round(erreur_absolue(1, 0), 2))  # 14.33\n```\nLes écarts sont 7, 13 et 23. Contrairement à l'erreur au carré, celle-ci ne donne pas un poids énorme aux grosses erreurs."),
],
"Installer son environnement Python": [
 Q("À quoi sert un environnement virtuel ?", ["À accélérer Python", "À isoler les bibliothèques de chaque projet", "À exécuter du code sans ordinateur"], 1,
   "Chaque projet garde ses propres versions. Mettre à jour une bibliothèque pour l'un ne casse pas l'autre."),
 Q("Quel fichier permet à quelqu'un d'autre de réinstaller les mêmes bibliothèques ?", ["requirements.txt", "README.md", "main.py"], 0,
   "On l'installe avec `pip install -r requirements.txt`."),
 C("Écris les commandes qui créent un environnement `.venv`, l'activent sur Mac ou Linux, puis installent NumPy, pandas et scikit-learn.",
   "```bash\npython3 -m venv .venv\nsource .venv/bin/activate\npip install numpy pandas scikit-learn\n```\nSous Windows, l'activation s'écrit `.venv\\Scripts\\activate`. Le paquet s'appelle `scikit-learn`, mais on l'importe avec `import sklearn`."),
],
"NumPy et pandas : manipuler un jeu de données": [
 N("Un tableau NumPy a pour forme `(120, 4)`. Combien de valeurs contient-il ?", 480, 0, "120 lignes × 4 colonnes = 480 valeurs."),
 Q("Que renvoie `df[df['prix'] > 100]` ?", ["La colonne prix", "Les lignes dont le prix dépasse 100", "Le nombre de prix au-dessus de 100"], 1,
   "`df['prix'] > 100` donne une série de vrai et de faux. Placée entre crochets, elle ne garde que les lignes à vrai."),
 C("Dans un DataFrame `df` avec les colonnes `ville` et `prix`, calcule le prix médian par ville, du plus cher au moins cher.",
   "```\nimport pandas as pd\n\ndf.groupby('ville')['prix'].median().sort_values(ascending=False)\n```\nLa médiane résiste mieux que la moyenne à un logement hors de prix."),
],
"Lire un graphique avant de modéliser": [
 Q("Quel graphique choisir pour voir le lien entre la surface et le prix de logements ?", ["Un nuage de points", "Un camembert", "Un histogramme"], 0,
   "Deux variables numériques se lisent sur un nuage de points. L'histogramme montre la répartition d'une seule variable."),
 N("Cinq salaires : 1800, 1900, 2000, 2100 et 12200. Quelle est la moyenne ?", 4000, 0,
   "La somme vaut 20000, donc la moyenne vaut 4000. Or quatre personnes sur cinq gagnent environ la moitié : la médiane, 2000, décrit mieux ce groupe."),
 C("Trace l'histogramme de la colonne `prix` d'un DataFrame `df`, avec 30 barres et un titre d'axe.",
   "```\nimport matplotlib.pyplot as plt\n\nplt.hist(df['prix'], bins=30)\nplt.xlabel('Prix en euros')\nplt.ylabel('Nombre de logements')\nplt.show()\n```\nRegarde la forme avant de modéliser : une longue traîne à droite invite à passer au logarithme."),
],
# ---------- 2. Régression ----------
"Une droite, une erreur, une descente de gradient": [
 Q("Le gradient de l'erreur par rapport à `a` est positif. Que fait-on de `a` ?", ["On l'augmente", "On le diminue", "On le remet à zéro"], 1,
   "Un gradient positif signifie que l'erreur monte quand `a` monte. On va donc dans l'autre sens."),
 N("`a` vaut 2, son gradient vaut 5 et le pas vaut 0,1. Combien vaut `a` après une étape ?", 1.5, 0.001,
   "a − pas × gradient = 2 − 0,1 × 5 = 1,5."),
 C("Minimise `f(x) = (x - 4) ** 2` par descente de gradient, en partant de 0 avec un pas de 0,1 et 100 étapes.",
   "La dérivée est `2 * (x - 4)`.\n\n```\nx = 0.0\nfor etape in range(100):\n    x -= 0.1 * 2 * (x - 4)\n\nprint(round(x, 3))  # 4.0\n```"),
],
"scikit-learn : entraîner, prédire, mesurer": [
 Q("Quelle méthode entraîne un modèle scikit-learn ?", ["predict", "fit", "score"], 1, "`fit` apprend, `predict` répond, `score` note."),
 N("Un modèle prédit 10, 12 et 20. Les vraies valeurs sont 12, 12 et 17. Quelle est l'erreur absolue moyenne ? (deux décimales)", 1.67, 0.01,
   "Les écarts sont 2, 0 et 3. Leur moyenne est 5 / 3, soit environ 1,67."),
 C("Entraîne une régression linéaire sur `X_train, y_train`, puis affiche son erreur absolue moyenne sur `X_test, y_test`.",
   "```\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_absolute_error\n\nmodele = LinearRegression().fit(X_train, y_train)\nprint(mean_absolute_error(y_test, modele.predict(X_test)))\n```\nOn mesure sur `X_test`, que le modèle n'a pas vu."),
],
"Plusieurs variables, et ce que disent les coefficients": [
 N("Un modèle dit : prix = 3000 × surface + 8000 × balcon + 20000. Quel prix pour 50 m² avec balcon (balcon = 1) ?", 178000, 0,
   "3000 × 50 + 8000 + 20000 = 178000 €."),
 Q("La surface en m² a pour coefficient 3000, le nombre de pièces 500. La surface est-elle forcément plus importante ?", ["Oui", "Non, les unités sont différentes"], 1,
   "Un coefficient dépend de l'unité. Pour comparer, on met d'abord les variables à la même échelle."),
 C("Affiche chaque coefficient d'un modèle entraîné à côté du nom de sa colonne. `X` est un DataFrame.",
   "```\nfor nom, coef in zip(X.columns, modele.coef_):\n    print(nom, round(coef, 1))\n\nprint('constante', round(modele.intercept_, 1))\n```\nUn coefficient se lit « toutes les autres variables restant égales »."),
],
"Projet : estimer le prix d'un appartement": [
 Q("Avec quoi comparer ton premier modèle ?", ["Avec rien, un modèle se suffit", "Avec une réponse simple, comme le prix médian"], 1,
   "Si le modèle ne bat pas « toujours répondre la médiane », il n'a rien appris d'utile."),
 N("La référence se trompe en moyenne de 60000 €, ton modèle de 42000 €. De combien de pour cent réduit-il l'erreur ?", 30, 0,
   "(60000 − 42000) / 60000 = 0,30, soit 30 %."),
 C("Écris une fonction qui renvoie l'erreur absolue moyenne obtenue en répondant toujours la médiane des prix d'entraînement.",
   "```\nfrom statistics import median\n\ndef reference(prix_train, prix_test):\n    m = median(prix_train)\n    return sum(abs(p - m) for p in prix_test) / len(prix_test)\n\nprint(reference([100, 200, 300], [150, 260]))  # 55.0\n```\nLa médiane vient des données d'entraînement seulement."),
],
# ---------- 3. Classer ----------
"Régression logistique et frontière de décision": [
 N("La fonction sigmoïde vaut `1 / (1 + e^(-z))`. Combien vaut-elle pour z = 0 ?", 0.5, 0.001, "e⁰ = 1, donc 1 / 2 = 0,5 : le modèle hésite. C'est exactement la frontière."),
 Q("Quelle forme a la frontière d'une régression logistique à deux variables ?", ["Une droite", "Un cercle", "N'importe laquelle"], 0,
   "Elle correspond à a·x + b·y + c = 0. Pour une frontière courbe, il faut ajouter des variables ou changer de modèle."),
 C("Écris la fonction sigmoïde et une fonction `classer(z)` qui renvoie 1 si la probabilité atteint 0,5.",
   "```\nfrom math import exp\n\ndef sigmoide(z):\n    return 1 / (1 + exp(-z))\n\ndef classer(z):\n    return int(sigmoide(z) >= 0.5)\n\nprint(round(sigmoide(2), 3))  # 0.881\nprint(classer(-1))  # 0\n```"),
],
"Précision, rappel et matrice de confusion": [
 N("Un filtre signale 50 messages, dont 40 sont vraiment indésirables. Quelle est sa précision, en pour cent ?", 80, 0, "Précision = 40 / 50 = 80 %."),
 N("Il y avait 160 messages indésirables et le filtre en a trouvé 40. Quel est son rappel, en pour cent ?", 25, 0, "Rappel = 40 / 160 = 25 %. Ce filtre se trompe peu, mais il laisse presque tout passer."),
 C("À partir de deux listes `vrais` et `predits` de 0 et de 1, calcule la précision et le rappel.",
   "```\ndef mesurer(vrais, predits):\n    vp = sum(v == p == 1 for v, p in zip(vrais, predits))\n    return vp / sum(predits), vp / sum(vrais)\n\nprint([round(x, 2) for x in mesurer([1, 1, 1, 0, 0], [1, 1, 0, 1, 0])])  # [0.67, 0.67]\n```\nEn pratique, prévois le cas où rien n'est prédit : la division par zéro est alors possible."),
],
"Choisir un seuil quand les erreurs n'ont pas le même coût": [
 Q("On abaisse le seuil de 0,5 à 0,2. Que fait le rappel ?", ["Il monte ou reste égal", "Il baisse", "Il ne change jamais"], 0,
   "On signale davantage de cas : on en retrouve au moins autant. En échange, la précision baisse le plus souvent."),
 N("Une fraude manquée coûte 100 €, une fausse alerte 5 €. Combien coûtent 3 fraudes manquées et 40 fausses alertes ?", 500, 0, "3 × 100 + 40 × 5 = 500 €."),
 C("Trouve, parmi 0,2, 0,5 et 0,8, le seuil le moins coûteux pour ces cas, avec 100 € par oubli et 5 € par fausse alerte.",
   "```\ncas = [(0.9, 1), (0.4, 1), (0.6, 0), (0.3, 0), (0.1, 0)]  # (probabilité, vrai)\n\ndef cout(seuil):\n    oublis = sum(v == 1 and p < seuil for p, v in cas)\n    alertes = sum(v == 0 and p >= seuil for p, v in cas)\n    return 100 * oublis + 5 * alertes\n\nprint([cout(s) for s in (0.2, 0.5, 0.8)])  # [10, 105, 100]\nprint(min((0.2, 0.5, 0.8), key=cout))  # 0.2\n```"),
],
"Projet : repérer les messages indésirables": [
 N("95 % des messages sont normaux. Quelle exactitude, en pour cent, obtient un modèle qui répond toujours « normal » ?", 95, 0,
   "95 %, sans avoir trouvé un seul message indésirable. Sur des classes déséquilibrées, l'exactitude seule trompe."),
 Q("Pour une boîte mail, quelle erreur est la plus gênante ?", ["Laisser passer une publicité", "Cacher un message important"], 1,
   "On vise donc une précision élevée, quitte à laisser passer quelques publicités."),
 C("Construis un modèle qui transforme des textes en nombres puis les classe, en une seule chaîne scikit-learn.",
   "```\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\n\nmodele = make_pipeline(TfidfVectorizer(), LogisticRegression())\nmodele.fit(textes_train, y_train)\nmodele.predict(['Gagnez un téléphone maintenant'])\n```"),
],
# ---------- 4. Évaluer ----------
"Entraînement, validation, test": [
 N("Sur 1000 lignes, tu gardes 60 % pour l'entraînement et 20 % pour la validation. Combien de lignes pour le test ?", 200, 0, "Il reste 20 %, soit 200 lignes."),
 Q("Quand utilise-t-on le jeu de test ?", ["À chaque réglage", "Une seule fois, à la fin", "Pour entraîner"], 1,
   "Si tu choisis tes réglages d'après le test, il ne mesure plus rien d'honnête. C'est le rôle du jeu de validation."),
 C("Découpe `X, y` en 60 % entraînement, 20 % validation et 20 % test avec scikit-learn.",
   "```\nfrom sklearn.model_selection import train_test_split\n\nX_reste, X_test, y_reste, y_test = train_test_split(X, y, test_size=0.2, random_state=0)\nX_train, X_val, y_train, y_val = train_test_split(X_reste, y_reste, test_size=0.25, random_state=0)\n```\nLe deuxième découpage prend 25 % des 80 % restants, soit 20 % du total."),
],
"Voir et mesurer le surapprentissage": [
 Q("Score d'entraînement 99 %, score de validation 71 %. Quel est le problème ?", ["Le modèle apprend trop peu", "Le modèle surapprend", "Tout va bien"], 1,
   "Il connaît ses exemples par cœur et généralise mal."),
 Q("Score d'entraînement 62 %, validation 61 %. Que tenter en premier ?", ["Un modèle plus souple ou de meilleures variables", "Un modèle plus simple"], 0,
   "Les deux scores sont bas et proches : le modèle est trop limité, pas trop libre."),
 C("Compare les scores d'entraînement et de validation d'un arbre de décision pour des profondeurs de 1 à 10.",
   "```\nfrom sklearn.tree import DecisionTreeClassifier\n\nfor p in range(1, 11):\n    m = DecisionTreeClassifier(max_depth=p, random_state=0).fit(X_train, y_train)\n    print(p, round(m.score(X_train, y_train), 2), round(m.score(X_val, y_val), 2))\n```\nGarde la profondeur où le score de validation est le plus haut. Au-delà, seul le score d'entraînement progresse."),
],
"La validation croisée": [
 N("Avec une validation croisée en 5 parties, combien de fois le modèle est-il entraîné ?", 5, 0, "Une fois par partie, chacune servant à son tour de validation."),
 N("Les scores sont 0,80, 0,84, 0,78, 0,82 et 0,86. Quel est le score moyen ?", 0.82, 0.001, "La somme vaut 4,10, donc la moyenne 0,82."),
 C("Écris sans bibliothèque une fonction qui découpe `n` lignes en `k` parties et renvoie, pour chacune, les indices d'entraînement et de validation.",
   "```\ndef decouper(n, k):\n    parties = [list(range(i, n, k)) for i in range(k)]\n    return [([j for j in range(n) if j not in p], p) for p in parties]\n\nprint(decouper(6, 3)[0])  # ([1, 2, 4, 5], [0, 3])\n```\nAvec scikit-learn : `cross_val_score(modele, X, y, cv=5)`."),
],
"Les fuites de données": [
 Q("Tu calcules la moyenne de toutes les lignes pour normaliser, puis tu découpes en entraînement et test. Est-ce une fuite ?", ["Oui", "Non"], 0,
   "La moyenne contient déjà de l'information sur le test. Découpe d'abord, calcule la moyenne sur l'entraînement ensuite."),
 Q("Pour prédire si un client va résilier, quelle colonne faut-il retirer ?", ["Son ancienneté", "La date de clôture du compte", "Son forfait"], 1,
   "Elle n'est remplie que pour ceux qui sont déjà partis : au moment de prédire, tu ne l'auras pas."),
 C("Écris une normalisation sans fuite : la moyenne et l'écart type viennent de l'entraînement, et servent aussi au test.",
   "```\nfrom statistics import mean, pstdev\n\ndef normaliser(train, test):\n    m, s = mean(train), pstdev(train)\n    return [(x - m) / s for x in train], [(x - m) / s for x in test]\n\nprint(normaliser([2, 4, 6, 8], [5])[1])  # [0.0]\n```"),
],
# ---------- 5. Arbres ----------
"Construire un arbre de décision": [
 N("Un groupe contient 5 oui et 5 non. Quelle est son impureté de Gini, `1 - p² - q²` ?", 0.5, 0.001, "1 − 0,25 − 0,25 = 0,5 : c'est le maximum pour deux classes."),
 Q("Que cherche l'arbre à chaque question ?", ["À séparer le mieux possible les classes", "À couper les données en deux moitiés égales"], 0,
   "Il choisit la question qui fait le plus baisser l'impureté moyenne, même si les groupes sont de tailles différentes."),
 C("Écris une fonction `gini` qui prend une liste d'étiquettes, quel que soit leur nombre de classes.",
   "```\ndef gini(etiquettes):\n    n = len(etiquettes)\n    return 1 - sum((etiquettes.count(c) / n) ** 2 for c in set(etiquettes))\n\nprint(gini(['oui', 'oui', 'non', 'non']))  # 0.5\nprint(gini(['oui', 'oui']))  # 0.0\n```"),
],
"Les forêts aléatoires": [
 N("Sur 100 arbres, 73 votent « oui ». Quelle probabilité de « oui » annonce la forêt si on compte les votes, en pour cent ?", 73, 0,
   "73 %. Remarque : scikit-learn fait la moyenne des probabilités de chaque arbre, ce qui donne un résultat proche."),
 Q("Pourquoi donner à chaque arbre des données un peu différentes ?", ["Pour aller plus vite", "Pour que leurs erreurs ne soient pas toutes les mêmes"], 1,
   "Des arbres identiques feraient les mêmes erreurs. S'ils diffèrent, une partie des erreurs se compense."),
 C("Écris un tirage avec remise de `n` lignes, puis le vote majoritaire d'une liste de réponses.",
   "```\nimport random\nfrom collections import Counter\n\ndef tirage(lignes):\n    return [random.choice(lignes) for _ in lignes]\n\ndef vote(reponses):\n    return Counter(reponses).most_common(1)[0][0]\n\nprint(len(tirage([1, 2, 3, 4])))  # 4\nprint(vote(['oui', 'non', 'oui']))  # oui\n```"),
],
"Le gradient boosting": [
 Q("Que prédit chaque nouvel arbre en gradient boosting, pour une régression ?", ["La valeur finale", "L'erreur qui reste après les arbres précédents"], 1,
   "Les arbres se suivent et chacun corrige ce qui reste. Dans une forêt, ils sont au contraire indépendants."),
 N("La prédiction actuelle est 100, la vraie valeur 140. Un arbre prédit parfaitement le reste, avec un taux d'apprentissage de 0,1. Nouvelle prédiction ?", 104, 0,
   "Reste = 40, et 100 + 0,1 × 40 = 104. On avance à petits pas pour moins surapprendre."),
 C("Simule 50 étapes de boosting pour une seule valeur : départ 0, cible 10, taux 0,1, chaque arbre prédisant exactement le reste.",
   "```\np = 0.0\nfor _ in range(50):\n    p += 0.1 * (10 - p)\n\nprint(round(p, 2))  # 9.95\n```\nLe reste est multiplié par 0,9 à chaque étape."),
],
"Projet : prédire le départ d'un client": [
 N("Le modèle signale 200 clients, dont 60 allaient vraiment partir. Une relance coûte 2 €. Combien coûte la relance par départ réellement repéré ? (deux décimales)", 6.67, 0.01,
   "200 × 2 = 400 €, et 400 / 60 = 6,67 €."),
 Q("L'équipe peut appeler 100 clients par semaine. Que lui donner ?", ["Tous ceux au-dessus de 50 %", "Les 100 plus fortes probabilités de départ"], 1,
   "C'est la capacité d'action qui fixe le seuil, pas la valeur 0,5."),
 C("À partir d'un dictionnaire client → probabilité, renvoie les `n` clients à appeler en premier.",
   "```\ndef a_appeler(probas, n):\n    return sorted(probas, key=probas.get, reverse=True)[:n]\n\nprint(a_appeler({'Ana': 0.2, 'Bob': 0.9, 'Cléo': 0.6}, 2))  # ['Bob', 'Cléo']\n```"),
],
# ---------- 6. Préparer ----------
"Que faire des valeurs manquantes": [
 N("Les âges connus sont 20, 30, 40 et 90. Par quelle valeur remplacer les âges absents si on choisit la médiane ?", 35, 0, "La médiane est entre 30 et 40, soit 35. La moyenne, 45, est tirée par le 90."),
 Q("Le revenu manque surtout chez ceux qui ont refusé de répondre. Que faire en plus de le remplacer ?", ["Rien", "Ajouter une colonne qui dit que la valeur manquait"], 1,
   "L'absence est elle-même une information. `SimpleImputer(add_indicator=True)` ajoute cette colonne."),
 C("Remplace les `None` d'une liste par la médiane des valeurs connues.",
   "```\nfrom statistics import median\n\ndef completer(valeurs):\n    m = median(v for v in valeurs if v is not None)\n    return [m if v is None else v for v in valeurs]\n\nprint(completer([20, None, 40, 30]))  # [20, 30, 40, 30]\n```"),
],
"Encoder des catégories": [
 N("Une colonne « couleur » a 4 valeurs possibles. Combien de colonnes crée un encodage un-parmi-n complet ?", 4, 0, "Une colonne de 0 et de 1 par valeur possible."),
 Q("Pourquoi éviter rouge = 1, vert = 2, bleu = 3 avec une régression linéaire ?", ["Les nombres sont trop petits", "Cela invente un ordre et des distances"], 1,
   "Le modèle croirait que le vert est « entre » le rouge et le bleu. Pour des tailles S, M, L, un ordre a en revanche du sens."),
 C("Écris un encodage un-parmi-n sans bibliothèque.",
   "```\ndef encoder(valeurs):\n    noms = sorted(set(valeurs))\n    return noms, [[int(v == n) for n in noms] for v in valeurs]\n\nprint(encoder(['rouge', 'bleu', 'rouge']))  # (['bleu', 'rouge'], [[0, 1], [1, 0], [0, 1]])\n```\nAvec scikit-learn, `OneHotEncoder(handle_unknown='ignore')` supporte aussi les valeurs jamais vues."),
],
"Créer des variables utiles": [
 N("Un logement de 60 m² coûte 210000 €. Quel est son prix au m² ?", 3500, 0, "210000 / 60 = 3500 € par m². Attention : calculé avec le prix à prédire, ce ratio serait une fuite."),
 Q("Tu prédis des ventes par heure. Que tirer de « 2025-03-14 18:30 » ?", ["Le texte tel quel", "L'heure, le jour de la semaine, le mois"], 1,
   "Le modèle ne sait pas lire une date. Tu lui donnes les habitudes qu'elle contient."),
 C("À partir d'une date `AAAA-MM-JJ`, renvoie le mois et indique si c'est un week-end.",
   "```\nfrom datetime import date\n\ndef variables(texte):\n    d = date.fromisoformat(texte)\n    return {'mois': d.month, 'week_end': d.weekday() >= 5}\n\nprint(variables('2025-03-15'))  # {'mois': 3, 'week_end': True}\n```"),
],
"Tout assembler dans un pipeline": [
 Q("Quel est le principal intérêt d'un pipeline ?", ["Il rend le modèle plus précis", "Il applique les mêmes étapes partout, sans fuite"], 1,
   "En validation croisée, la préparation est réapprise sur chaque partie d'entraînement. C'est ce qu'on oublie en le faisant à la main."),
 Q("Que fait `pipeline.predict(X)` avec les étapes de préparation ?", ["Il les réapprend sur X", "Il applique ce qu'elles ont appris pendant fit"], 1,
   "Il appelle `transform`, jamais `fit`, sur les nouvelles données."),
 C("Assemble un pipeline qui complète et normalise les colonnes `nums`, encode les colonnes `cats`, puis entraîne une régression logistique.",
   "```\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\npreparation = ColumnTransformer([\n    ('nums', make_pipeline(SimpleImputer(strategy='median'), StandardScaler()), nums),\n    ('cats', OneHotEncoder(handle_unknown='ignore'), cats),\n])\nmodele = make_pipeline(preparation, LogisticRegression(max_iter=1000))\nmodele.fit(X_train, y_train)\n```"),
],
# ---------- 7. Sans étiquettes ----------
"Regrouper avec k-means": [
 N("Un groupe contient les points 2, 4 et 9. Où se place son centre ?", 5, 0, "Le centre est la moyenne : 15 / 3 = 5."),
 Q("Pourquoi normaliser avant k-means ?", ["Sinon la variable aux plus grands nombres décide de tout", "Sinon l'algorithme refuse de tourner"], 0,
   "k-means mesure des distances. Un revenu en euros écraserait un âge en années."),
 C("Écris une étape de k-means sur des nombres : attribuer chaque point au centre le plus proche, puis recalculer les centres.",
   "```\ndef etape(points, centres):\n    groupes = [[] for _ in centres]\n    for p in points:\n        i = min(range(len(centres)), key=lambda k: abs(p - centres[k]))\n        groupes[i].append(p)\n    return [sum(g) / len(g) if g else c for g, c in zip(groupes, centres)]\n\nprint(etape([1, 2, 3, 10, 12], [0, 9]))  # [2.0, 11.0]\n```\nOn répète jusqu'à ce que les centres ne bougent plus."),
],
"Réduire les dimensions avec l'ACP": [
 N("Trois axes expliquent 55 %, 25 % et 10 % de la variance. Quelle part gardes-tu avec les deux premiers, en pour cent ?", 80, 0, "55 + 25 = 80 %."),
 Q("Que cherche le premier axe d'une ACP ?", ["La direction où les données s'étalent le plus", "La variable la plus utile pour prédire"], 0,
   "L'ACP ne connaît pas la réponse à prédire. Une direction très étalée n'est pas toujours la plus utile."),
 C("Réduis `X` à deux dimensions après normalisation, et affiche la part de variance gardée.",
   "```\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\nacp = PCA(n_components=2)\nX2 = acp.fit_transform(StandardScaler().fit_transform(X))\nprint(acp.explained_variance_ratio_.sum())\n```"),
],
"Détecter des anomalies": [
 N("Moyenne 50, écart type 4. À combien d'écarts types se trouve la valeur 62 ?", 3, 0, "(62 − 50) / 4 = 3. Beaucoup de règles simples alertent à partir de 3."),
 Q("Pourquoi la médiane est-elle souvent préférable ici à la moyenne ?", ["Elle se calcule plus vite", "Une anomalie énorme ne la déplace presque pas"], 1,
   "Une valeur extrême gonfle la moyenne et l'écart type, et peut ainsi se cacher elle-même."),
 C("Repère les valeurs hors de l'intervalle `[Q1 - 1,5 × EI, Q3 + 1,5 × EI]`, où EI = Q3 − Q1.",
   "```\nfrom statistics import quantiles\n\ndef anomalies(v):\n    q1, _, q3 = quantiles(v, n=4)\n    marge = 1.5 * (q3 - q1)\n    return [x for x in v if x < q1 - marge or x > q3 + marge]\n\nprint(anomalies([10, 11, 12, 12, 13, 14, 60]))  # [60]\n```"),
],
"Projet : segmenter une clientèle": [
 Q("Comment savoir si tes groupes sont utiles ?", ["Ils ont tous la même taille", "Tu peux décrire chacun et agir différemment pour lui"], 1,
   "Un bon score technique ne suffit pas. Si deux groupes appellent la même action, réunis-les."),
 N("Un client a dépensé 480 € en 6 commandes. Quel est son panier moyen ?", 80, 0, "480 / 6 = 80 €."),
 C("À partir d'une liste de commandes `(client, jour, montant)`, calcule pour chaque client son dernier jour, son nombre de commandes et sa dépense totale.",
   "```\ndef profils(commandes):\n    r = {}\n    for client, jour, montant in commandes:\n        d, n, t = r.get(client, (0, 0, 0))\n        r[client] = (max(d, jour), n + 1, t + montant)\n    return r\n\nprint(profils([('Ana', 3, 20), ('Ana', 9, 30), ('Bob', 5, 10)]))  # {'Ana': (9, 2, 50), 'Bob': (5, 1, 10)}\n```\nCes trois nombres, normalisés, forment une bonne entrée pour k-means."),
],
# ---------- 8. Réseaux ----------
"Un neurone, puis une couche": [
 N("Un neurone a pour poids 2 et −1, pour biais 0,5, et une activation ReLU. Que renvoie-t-il pour les entrées 3 et 4 ?", 2.5, 0.001, "2 × 3 − 1 × 4 + 0,5 = 2,5. ReLU laisse passer les nombres positifs."),
 N("Une couche relie 4 entrées à 8 neurones, avec un biais par neurone. Combien de paramètres ?", 40, 0, "4 × 8 poids + 8 biais = 40."),
 C("Écris une couche complète avec ReLU, sans bibliothèque.",
   "```\ndef couche(entrees, poids, biais):\n    return [max(0, sum(e * p for e, p in zip(entrees, ligne)) + b)\n            for ligne, b in zip(poids, biais)]\n\nprint(couche([3, 4], [[2, -1], [-1, 0]], [0.5, 1]))  # [2.5, 0]\n```\nSans l'activation, empiler des couches reviendrait à n'en avoir qu'une seule."),
],
"La rétropropagation pas à pas": [
 N("y = (w × x − 1)², avec w = 2 et x = 3. Combien vaut dy/dw ?", 30, 0, "u = 5. dy/du = 2u = 10 et du/dw = x = 3. En multipliant : 30."),
 Q("Dans quel ordre la rétropropagation calcule-t-elle les gradients ?", ["De la sortie vers l'entrée", "De l'entrée vers la sortie"], 0,
   "Elle réutilise le gradient de la couche suivante, ce qui évite de tout recalculer pour chaque poids."),
 C("Vérifie un gradient par le calcul : compare la formule à `(f(w + h) - f(w - h)) / 2h`.",
   "```\nf = lambda w: (w * 3 - 1) ** 2\nh = 1e-5\nnumerique = (f(2 + h) - f(2 - h)) / (2 * h)\n\nprint(round(numerique, 3))  # 30.0\n```\nCe test repère presque toutes les erreurs de dérivée."),
],
"Écrire une boucle d'entraînement en PyTorch": [
 Q("Que se passe-t-il si on oublie `optimiseur.zero_grad()` ?", ["Rien", "Les gradients s'additionnent d'un lot à l'autre", "PyTorch affiche une erreur"], 1,
   "PyTorch accumule les gradients, sans prévenir. L'entraînement devient alors instable."),
 N("Avec 50000 images et des lots de 100, combien d'étapes compte une époque ?", 500, 0, "50000 / 100 = 500."),
 C("Remets dans l'ordre et écris les cinq actions d'une étape d'entraînement.",
   "```\nfor X, y in chargeur:\n    prediction = modele(X)\n    perte = critere(prediction, y)\n    optimiseur.zero_grad()\n    perte.backward()\n    optimiseur.step()\n```\nPrédire, mesurer, effacer les anciens gradients, calculer les nouveaux, avancer."),
],
"Projet : reconnaître des chiffres manuscrits": [
 N("Une image de 28 × 28 pixels est aplatie. Combien d'entrées a le réseau ?", 784, 0, "28 × 28 = 784."),
 Q("Combien de sorties pour reconnaître les chiffres de 0 à 9 ?", ["1", "9", "10"], 2, "Une par chiffre. La plus grande donne la réponse."),
 C("Écris la fonction softmax, qui transforme des scores en probabilités, puis trouve le chiffre prédit.",
   "```\nfrom math import exp\n\ndef softmax(s):\n    m = max(s)\n    e = [exp(x - m) for x in s]\n    return [x / sum(e) for x in e]\n\np = softmax([1, 3, 2])\nprint([round(x, 2) for x in p])  # [0.09, 0.67, 0.24]\nprint(p.index(max(p)))  # 1\n```\nRetirer le maximum ne change pas le résultat, mais évite des nombres gigantesques."),
],
# ---------- 9. Texte ----------
"Du mot au vecteur": [
 N("Quel est le produit scalaire de (1, 2, 0) et (3, 1, 5) ?", 5, 0, "1 × 3 + 2 × 1 + 0 × 5 = 5."),
 Q("Que veut dire une similarité cosinus proche de 1 ?", ["Les vecteurs pointent dans la même direction", "Les mots ont le même nombre de lettres"], 0,
   "Seule la direction compte, pas la longueur. Des mots employés dans des contextes proches ont des vecteurs proches."),
 C("Écris la similarité cosinus de deux vecteurs.",
   "```\nfrom math import sqrt\n\ndef cosinus(a, b):\n    produit = sum(x * y for x, y in zip(a, b))\n    return produit / (sqrt(sum(x * x for x in a)) * sqrt(sum(y * y for y in b)))\n\nprint(round(cosinus([1, 2], [2, 4]), 3))  # 1.0\nprint(cosinus([1, 0], [0, 1]))  # 0.0\n```"),
],
"Le mécanisme d'attention": [
 Q("Dans « Le chat dort car il est fatigué », que permet l'attention pour « il » ?", ["De le supprimer", "De regarder surtout « chat »"], 1,
   "Chaque mot pondère les autres. Un poids fort sur « chat » donne à « il » son sens."),
 N("Pour un texte de 100 mots, combien de poids calcule une tête d'attention, si chaque mot regarde tous les mots ?", 10000, 0,
   "100 × 100 = 10000. Doubler la longueur multiplie ce nombre par quatre."),
 C("Calcule la sortie d'attention pour une requête : scores par produit scalaire, softmax, puis moyenne pondérée des valeurs.",
   "```\nfrom math import exp, sqrt\n\ndef attention(q, cles, valeurs):\n    s = [sum(a * b for a, b in zip(q, c)) / sqrt(len(q)) for c in cles]\n    e = [exp(x) for x in s]\n    return sum(x / sum(e) * v for x, v in zip(e, valeurs))\n\nprint(attention([1, 0], [[0, 1], [0, 2]], [10, 20]))  # 15.0\n```\nLes deux scores valent 0 : les poids sont égaux et la sortie est la moyenne."),
],
"Adapter un modèle préentraîné": [
 Q("Tu as 300 textes annotés. Que choisir ?", ["Entraîner un modèle de langue depuis zéro", "Partir d'un modèle préentraîné"], 1,
   "Il connaît déjà la langue. Tes 300 exemples servent seulement à lui apprendre ta tâche."),
 Q("Quel pas d'apprentissage pour adapter ce modèle ?", ["Petit, par exemple 0,00002", "Grand, par exemple 0,1"], 0,
   "Un grand pas effacerait en quelques étapes ce que le modèle savait déjà."),
 C("Gèle toutes les couches d'un modèle PyTorch sauf la dernière, nommée `modele.classifier`.",
   "```\nfor p in modele.parameters():\n    p.requires_grad = False\nfor p in modele.classifier.parameters():\n    p.requires_grad = True\n```\nL'entraînement devient bien plus léger. Si le score plafonne, dégèle ensuite les dernières couches."),
],
"Projet : classer des avis clients": [
 Q("Quel avis risque de tromper un modèle qui compte seulement les mots ?", ["Très bon produit", "Pas bon du tout"], 1,
   "Il voit « bon » sans tenir compte de « pas ». Les paires de mots ou un modèle de langue corrigent cela."),
 N("Sur 80 avis négatifs, le modèle en retrouve 68. Quel est son rappel sur les négatifs, en pour cent ?", 85, 0, "68 / 80 = 85 %."),
 C("Transforme un texte en paires de mots consécutifs.",
   "```\ndef paires(texte):\n    mots = texte.lower().split()\n    return [' '.join(p) for p in zip(mots, mots[1:])]\n\nprint(paires('Pas bon du tout'))  # ['pas bon', 'bon du', 'du tout']\n```\nAvec scikit-learn : `TfidfVectorizer(ngram_range=(1, 2))`."),
],
# ---------- 10. En ligne ----------
"Sauvegarder et versionner un modèle": [
 Q("Que faut-il garder avec le fichier du modèle ?", ["Rien d'autre", "La version des bibliothèques, les données utilisées et le score"], 1,
   "Sans cela, impossible de le reproduire, ni de savoir si le suivant est meilleur."),
 Q("Peut-on ouvrir sans risque un fichier joblib trouvé sur internet ?", ["Oui", "Non, il peut exécuter du code"], 1,
   "Les formats pickle et joblib peuvent lancer n'importe quel code à l'ouverture. N'ouvre que les tiens."),
 C("Sauvegarde un modèle avec joblib, et à côté un fichier JSON avec la date, le score et la version de scikit-learn.",
   "```\nimport json\nfrom datetime import date\nimport joblib\nimport sklearn\n\njoblib.dump(modele, 'modele_v1.joblib')\ninfos = {'date': str(date.today()), 'score': score, 'sklearn': sklearn.__version__}\nwith open('modele_v1.json', 'w') as f:\n    json.dump(infos, f)\n```"),
],
"L'exposer derrière une API": [
 Q("Où charger le modèle ?", ["Une fois, au démarrage de l'API", "À chaque requête"], 0, "Le charger à chaque appel rendrait chaque réponse très lente."),
 Q("L'utilisateur envoie une surface de −20. Que doit faire l'API ?", ["Prédire quand même", "Refuser avec un message clair"], 1,
   "Le modèle répondrait n'importe quoi avec assurance. On vérifie les entrées avant de prédire."),
 C("Écris une API FastAPI avec une route `/predire` qui reçoit une surface strictement positive et renvoie un prix.",
   "```\nimport joblib\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nmodele = joblib.load('modele_v1.joblib')\n\nclass Logement(BaseModel):\n    surface: float = Field(gt=0)\n\n@app.post('/predire')\ndef predire(l: Logement):\n    return {'prix': float(modele.predict([[l.surface]])[0])}\n```"),
],
"Surveiller la dérive": [
 Q("Les clients changent, mais tu ne connais pas encore les vraies réponses. Que surveiller ?", ["L'exactitude", "La répartition des entrées et des prédictions"], 1,
   "Elle se mesure tout de suite, alors que l'exactitude demande d'attendre les vraies réponses."),
 N("L'âge moyen passe de 40 à 46 ans, avec un écart type de 12 à l'entraînement. De combien d'écarts types a-t-il bougé ?", 0.5, 0.001, "(46 − 40) / 12 = 0,5."),
 C("Écris une alerte qui se déclenche si la moyenne des nouvelles valeurs s'éloigne de plus de 0,3 écart type de celle d'entraînement.",
   "```\nfrom statistics import mean, pstdev\n\ndef derive(reference, nouvelles, limite=0.3):\n    return abs(mean(nouvelles) - mean(reference)) / pstdev(reference) > limite\n\nprint(derive([30, 40, 50], [41, 39, 40]))  # False\nprint(derive([30, 40, 50], [50, 52, 48]))  # True\n```"),
],
"Projet final : ton modèle, de bout en bout": [
 Q("Par quoi commencer ?", ["Choisir l'algorithme", "Écrire la décision que le modèle doit aider à prendre"], 1,
   "La décision fixe la mesure d'erreur, les données utiles et le moment où le modèle est assez bon."),
 Q("Ton modèle fait 2 % de mieux que la référence simple, mais demande un serveur coûteux. Que faire ?", ["Le mettre en ligne", "Comparer ce gain à ce qu'il coûte"], 1,
   "2 % peuvent valoir une fortune ou rien du tout. Seul le calcul le dit."),
 C("Rédige la fiche de ton projet : décision, données, référence simple, mesure, résultat, limites, surveillance.",
   "Exemple :\n\n- **Décision** : quels clients appeler cette semaine.\n- **Données** : 12 mois d'historique, sans la date de clôture.\n- **Référence** : appeler les clients les plus récents.\n- **Mesure** : départs repérés parmi 100 appels.\n- **Résultat** : comparé à la référence, sur un mois jamais vu.\n- **Limites** : rien sur les clients de moins de 30 jours.\n- **Surveillance** : répartition des entrées chaque semaine."),
],
}

# Titre et auteur vérifiés auprès de YouTube en décembre 2026.
VIDEOS = {
"Ce que fait vraiment un modèle": ["89Fo1aaqju0"], "Installer son environnement Python": ["82KLS2C_gNQ"],
"NumPy et pandas : manipuler un jeu de données": ["NzDQTrqsxas", "zZkNOdBWgFQ"],
"Lire un graphique avant de modéliser": ["O_OeWxpnUc0", "MILtbfrMGL4"],
"Une droite, une erreur, une descente de gradient": ["JtmzCiVKAR4"],
"scikit-learn : entraîner, prédire, mesurer": ["P6kSc3qVph0"],
"Plusieurs variables, et ce que disent les coefficients": ["_TE9fDgtOaE"],
"Projet : estimer le prix d'un appartement": ["1bJYEE9qgS4"],
"Régression logistique et frontière de décision": ["VlMm4VZ6lk4"],
"Choisir un seuil quand les erreurs n'ont pas le même coût": ["zPEaC_yvL_k"],
"Entraînement, validation, test": ["w_bLGK4Pteo", "wnx74ICo4yg"],
"Voir et mesurer le surapprentissage": ["bhJgOrnvqp0"], "La validation croisée": ["VoyMOVfCSfc"],
"Construire un arbre de décision": ["gxS_R1Ph9ak", "EgyIY9vKrcU"], "Les forêts aléatoires": ["QQN5NjJtUcc", "D2IazsNG9_g"],
"Le gradient boosting": ["RILUEcARYGQ", "ozpK9P9sMIo"], "Projet : prédire le départ d'un client": ["ydk1mUqwsVQ"],
"Que faire des valeurs manquantes": ["QVEJJNsz-eM", "eIqMY6uHr9c"], "Encoder des catégories": ["DUt597w8lYw"],
"Créer des variables utiles": ["T4nZDuakYlU"], "Tout assembler dans un pipeline": ["OGWwzm304Xs", "41mnga4ptso"],
"Regrouper avec k-means": ["FTtzd31IAOw", "_j6em0xbdlM"], "Réduire les dimensions avec l'ACP": ["IhBjLeDpOGg", "VdpNEjStT5g"],
"Détecter des anomalies": ["s1QW1Js_8RY"], "Projet : segmenter une clientèle": ["u64sWJEP4S0"],
"Un neurone, puis une couche": ["5TpBe7KTAHE", "YMP-lU-xqyc"], "La rétropropagation pas à pas": ["lglt8BZ6Ld4", "OgSA7liZMXI"],
"Écrire une boucle d'entraînement en PyTorch": ["08mgOwfqYh4"],
"Projet : reconnaître des chiffres manuscrits": ["LXvSdSKw9dk", "4NRLysodIwY"],
"Le mécanisme d'attention": ["Boo_XLxQMlI", "yFFcuT1sK_Y"], "Adapter un modèle préentraîné": ["47luwoizXKs"],
"Projet : classer des avis clients": ["Seqxhwv7I6U", "oEoAEcqMemc"], "L'exposer derrière une API": ["rO56OePQhhg"],
"Surveiller la dérive": ["k2CjEy9BcWQ", "bdR_3UqbrtQ"], "Projet final : ton modèle, de bout en bout": ["6ThM6GVSzNI"],
}

# identifiant -> (titre, auteur)
INFOS = {
"08mgOwfqYh4": ("Pytorch MNIST : Réseau de neurones (Part 1) - Formation à Pytorch et au NLP #2", "Thibault Neveu"),
"1bJYEE9qgS4": ("DATA SCIENCE ET DÉMARCHE DE TRAVAIL (26/30)", "Machine Learnia"),
"41mnga4ptso": ("SKLEARN PIPELINE AVANCÉE", "Machine Learnia"),
"47luwoizXKs": ("Analyse de sentiments avec un modèle Machine Learning pré-entraîné de Hugging Face", "J.A DATATECH CONSULTING"),
"4NRLysodIwY": ("RÉSEAU DE NEURONES PROFOND - DEEP LEARNING 10", "Machine Learnia"),
"5TpBe7KTAHE": ("PROGRAMMATION d'un NEURONE ARTIFICIEL (DEEP LEARNING 5)", "Machine Learnia"),
"6ThM6GVSzNI": ("Apprendre le Machine Learning : Que faire maintenant ??? (30/30)", "Machine Learnia"),
"82KLS2C_gNQ": ("FORMATION PYTHON MACHINE LEARNING (2020) (1/30)", "Machine Learnia"),
"89Fo1aaqju0": ("Comment développer votre premier programme d’intelligence artificielle ?", "Machine Learnia"),
"Boo_XLxQMlI": ("Comment marche ChatGPT ? (Cyril Letrouit)", "VideoDiMath"),
"D2IazsNG9_g": ("La sagesse des forêts | Intelligence Artificielle 17", "Science4All"),
"DUt597w8lYw": ("scikit-learn: Encodage et Normalisation des données+Train_Test_Split()#6", "JAFWINDATA"),
"EgyIY9vKrcU": ("Les Bases De L'Arbre De Décision Expliquées Simplement | 100JoursDeML -Jour 54", "LeCoinStat"),
"FTtzd31IAOw": ("APPRENTISSAGE NON-SUPERVISÉ avec Python (24/30)", "Machine Learnia"),
"IhBjLeDpOGg": ("Comprendre l'ACP en Moins de 20 min: Analyse en Composantes Principales -Guide Pour Débutants", "LeCoinStat"),
"JtmzCiVKAR4": ("LES GRADIENTS D'UN NEURONE - DEEP LEARNING (03)", "Machine Learnia"),
"LXvSdSKw9dk": ("PROGRAMMER UN RÉSEAU DE NEURONES à 2 COUCHES - DEEP LEARNING 9", "Machine Learnia"),
"MILtbfrMGL4": ("MATPLOTLIB - Graphiques Importants (15/30)", "Machine Learnia"),
"NzDQTrqsxas": ("PYTHON NUMPY machine learning (10/30)", "Machine Learnia"),
"OGWwzm304Xs": ("PYTHON SKLEARN PRE-PROCESSING + PIPELINE (22/30)", "Machine Learnia"),
"O_OeWxpnUc0": ("MATPLOTLIB - Les Bases ! (14/30)", "Machine Learnia"),
"OgSA7liZMXI": ("La rétropropagation (backprop) | Intelligence artificielle 43", "Science4All"),
"P6kSc3qVph0": ("PYTHON SKLEARN: KNN, LinearRegression et SUPERVISED LEARNING (20/30)", "Machine Learnia"),
"QQN5NjJtUcc": ("Tout savoir sur le Random Forest - LES MODELES D'ARBRES #8", "AI for you - Morgan Gautherot"),
"QVEJJNsz-eM": ("SKLEARN IMPUTER : NETTOYAGE DE DONNÉES", "Machine Learnia"),
"RILUEcARYGQ": ("Tout savoir sur les Gradient Boosting Tree - LES MODELES D'ARBRES #14", "AI for you - Morgan Gautherot"),
"Seqxhwv7I6U": ("Sentiment Analysis en NLP (Hugging Face / Transformers)", "MASTER 2 SISE DATA SCIENCE"),
"T4nZDuakYlU": ("FEATURE SELECTION avec SKLEARN (23/30)", "Machine Learnia"),
"VdpNEjStT5g": ("Game of ACP : l'Analyse en Composantes Principales expliquée par les personnages de Game of Thrones", "Stat' Apprendra"),
"VlMm4VZ6lk4": ("LE PERCEPTRON - DEEP LEARNING (02)", "Machine Learnia"),
"VoyMOVfCSfc": ("CROSS-VALIDATION SKLEARN PYTHON (Techniques expliquées en Français)", "Machine Learnia"),
"YMP-lU-xqyc": ("RÉSEAU DE NEURONES (2 COUCHES) - DEEP LEARNING 7", "Machine Learnia"),
"_TE9fDgtOaE": ("MÉTRIQUES de RÉGRESSIONS en DATA SCIENCE (Coefficient de Détermination, Erreur Quadratique, etc... )", "Machine Learnia"),
"_j6em0xbdlM": ("Comprendre K means (K moyennes) -Exemple Pratique -Machine Learning / Apprentissage automatique", "Comprendre l'informatique"),
"bdR_3UqbrtQ": ("CPMAI - Module 6 - 6.4 Dérive des données vs Concept Drift et test KS", "François R. JOLY"),
"bhJgOrnvqp0": ("Biais, variance et sur-apprentissage", "Alexandre TL"),
"eIqMY6uHr9c": ("Méthodes d'imputation des données manquantes (1 et 2 sur 5)", "Methodo Recherche"),
"gxS_R1Ph9ak": ("Tout savoir sur les arbres de décision - LES MODELES D'ARBRES #2", "AI for you - Morgan Gautherot"),
"k2CjEy9BcWQ": ("Comment détecter la dérive des données lors de la formation d'un modèle Machine Learning ?", "J.A DATATECH CONSULTING"),
"lglt8BZ6Ld4": ("La BACK-PROPAGATION - DEEP LEARNING 8", "Machine Learnia"),
"oEoAEcqMemc": ("L'analyse des sentiments en 3 LIGNES avec les modèles pré-entraînés | hugging face transformers", "H2ES INSTITUTE"),
"ozpK9P9sMIo": ("Comparaison de modèle XGBoost, LightGBM et CatBoost en Python - Le Guide Complet", "LeCoinStat"),
"rO56OePQhhg": ("Comment déployer votre modèle de Machine Learning avec FastAPI ?", "J.A DATATECH CONSULTING"),
"s1QW1Js_8RY": ("DÉTECTION D’ANOMALIES : 4 méthodes essentielles expliquées simplement en Machine Learning !", "Statistical Models for Social Sciences"),
"u64sWJEP4S0": ("EXPLORATORY DATA ANALYSIS - CORRIGÉ (27/30)", "Machine Learnia"),
"w_bLGK4Pteo": ("PYTHON SKLEARN - MODEL SELECTION : Train_test_split, Cross Validation, GridSearchCV (21/30)", "Machine Learnia"),
"wnx74ICo4yg": ("Machine Learning - Subdivision train_test_split avec Scikit-Learn", "MASTER 2 SISE DATA SCIENCE"),
"yFFcuT1sK_Y": ("Attention Décortiquée : Ce Qui Se Passe Vraiment dans Q × K × V", "Projets IA"),
"ydk1mUqwsVQ": ("Exercice corrigé - Decision Tree et Random Forest avec scikit-learn en Python | Cycle avancé IA #4", "EpiMed Open Course"),
"zPEaC_yvL_k": ("Sklearn make_scorer tutoriel : Créer vos propres métriques.", "Machine Learnia"),
"zZkNOdBWgFQ": ("PANDAS PYTHON Français - Introduction + Analyse du Titanic (17/30)", "Machine Learnia"),
}


def videos(titre):
    return [{"titre": INFOS[v][0], "auteur": INFOS[v][1], "url": "https://www.youtube.com/watch?v=" + v}
            for v in VIDEOS.get(titre, [])]
