# Machine learning en pratique

Une formation gratuite au machine learning, en français : 40 leçons, 120 exercices corrigés, 51 vidéos conseillées, et du code Python à exécuter directement dans la page.

**[Ouvrir la formation](https://lyam92383-hue.github.io/formation-ml/)**

Aucune inscription, aucun paiement, aucune publicité. La progression reste dans le navigateur de l'élève.

## Pour qui ?

Il suffit de savoir écrire une boucle et une fonction en Python. Les maths sont introduites au moment où elles servent.

## Ce qu'on y trouve

- **Des leçons courtes**, avec le résultat réel de chaque bloc de code.
- **Un bouton « Exécuter »** : Python, NumPy, pandas, scikit-learn et matplotlib tournent dans le navigateur grâce à [Pyodide](https://pyodide.org/). Le code est modifiable.
- **Des exercices** à choix, de calcul et de code, tous corrigés.
- **Un tableau de bord** : progression, jours de travail, export et import.
- **Un labo** où l'on regarde un réseau de neurones chercher sa frontière.

Les leçons se lisent aussi ici, sur GitHub.

## Programme

<!-- sommaire -->

### 1. Les bases qui servent vraiment

Comprendre ce qu'est un modèle et préparer ses outils.

1. [Ce que fait vraiment un modèle](cours/01-les-bases-qui-servent-vraiment/01-ce-que-fait-vraiment-un-modele.md)
2. [Installer son environnement Python](cours/01-les-bases-qui-servent-vraiment/02-installer-son-environnement-python.md)
3. [NumPy et pandas : manipuler un jeu de données](cours/01-les-bases-qui-servent-vraiment/03-numpy-et-pandas-manipuler-un-jeu-de-donnees.md)
4. [Lire un graphique avant de modéliser](cours/01-les-bases-qui-servent-vraiment/04-lire-un-graphique-avant-de-modeliser.md)

### 2. Ta première régression

Prédire un nombre, d'abord à la main, puis avec scikit-learn.

1. [Une droite, une erreur, une descente de gradient](cours/02-ta-premiere-regression/01-une-droite-une-erreur-une-descente-de-gradient.md)
2. [scikit-learn : entraîner, prédire, mesurer](cours/02-ta-premiere-regression/02-scikit-learn-entrainer-predire-mesurer.md)
3. [Plusieurs variables, et ce que disent les coefficients](cours/02-ta-premiere-regression/03-plusieurs-variables-et-ce-que-disent-les-coefficients.md)
4. [Projet : estimer le prix d'un appartement](cours/02-ta-premiere-regression/04-projet-estimer-le-prix-d-un-appartement.md)

### 3. Classer

Répondre par oui ou non, et choisir quelles erreurs on accepte.

1. [Régression logistique et frontière de décision](cours/03-classer/01-regression-logistique-et-frontiere-de-decision.md)
2. [Précision, rappel et matrice de confusion](cours/03-classer/02-precision-rappel-et-matrice-de-confusion.md)
3. [Choisir un seuil quand les erreurs n'ont pas le même coût](cours/03-classer/03-choisir-un-seuil-quand-les-erreurs-n-ont-pas-le-meme-cout.md)
4. [Projet : repérer les messages indésirables](cours/03-classer/04-projet-reperer-les-messages-indesirables.md)

### 4. Évaluer sans se mentir

Savoir si un modèle marchera sur des données qu'il n'a jamais vues.

1. [Entraînement, validation, test](cours/04-evaluer-sans-se-mentir/01-entrainement-validation-test.md)
2. [Voir et mesurer le surapprentissage](cours/04-evaluer-sans-se-mentir/02-voir-et-mesurer-le-surapprentissage.md)
3. [La validation croisée](cours/04-evaluer-sans-se-mentir/03-la-validation-croisee.md)
4. [Les fuites de données](cours/04-evaluer-sans-se-mentir/04-les-fuites-de-donnees.md)

### 5. Arbres et forêts

Les modèles les plus utiles sur des données en tableau.

1. [Construire un arbre de décision](cours/05-arbres-et-forets/01-construire-un-arbre-de-decision.md)
2. [Les forêts aléatoires](cours/05-arbres-et-forets/02-les-forets-aleatoires.md)
3. [Le gradient boosting](cours/05-arbres-et-forets/03-le-gradient-boosting.md)
4. [Projet : prédire le départ d'un client](cours/05-arbres-et-forets/04-projet-predire-le-depart-d-un-client.md)

### 6. Préparer les données

Transformer un fichier brut en quelque chose qu'un modèle peut lire.

1. [Que faire des valeurs manquantes](cours/06-preparer-les-donnees/01-que-faire-des-valeurs-manquantes.md)
2. [Encoder des catégories](cours/06-preparer-les-donnees/02-encoder-des-categories.md)
3. [Créer des variables utiles](cours/06-preparer-les-donnees/03-creer-des-variables-utiles.md)
4. [Tout assembler dans un pipeline](cours/06-preparer-les-donnees/04-tout-assembler-dans-un-pipeline.md)

### 7. Apprendre sans étiquettes

Trouver des groupes et des anomalies quand personne n'a donné la réponse.

1. [Regrouper avec k-means](cours/07-apprendre-sans-etiquettes/01-regrouper-avec-k-means.md)
2. [Réduire les dimensions avec l'ACP](cours/07-apprendre-sans-etiquettes/02-reduire-les-dimensions-avec-l-acp.md)
3. [Détecter des anomalies](cours/07-apprendre-sans-etiquettes/03-detecter-des-anomalies.md)
4. [Projet : segmenter une clientèle](cours/07-apprendre-sans-etiquettes/04-projet-segmenter-une-clientele.md)

### 8. Réseaux de neurones

Du neurone seul à un réseau entraîné avec PyTorch.

1. [Un neurone, puis une couche](cours/08-reseaux-de-neurones/01-un-neurone-puis-une-couche.md)
2. [La rétropropagation pas à pas](cours/08-reseaux-de-neurones/02-la-retropropagation-pas-a-pas.md)
3. [Écrire une boucle d'entraînement en PyTorch](cours/08-reseaux-de-neurones/03-ecrire-une-boucle-d-entrainement-en-pytorch.md)
4. [Projet : reconnaître des chiffres manuscrits](cours/08-reseaux-de-neurones/04-projet-reconnaitre-des-chiffres-manuscrits.md)

### 9. Texte et modèles de langue

Représenter des mots, comprendre l'attention, adapter un modèle existant.

1. [Du mot au vecteur](cours/09-texte-et-modeles-de-langue/01-du-mot-au-vecteur.md)
2. [Le mécanisme d'attention](cours/09-texte-et-modeles-de-langue/02-le-mecanisme-d-attention.md)
3. [Adapter un modèle préentraîné](cours/09-texte-et-modeles-de-langue/03-adapter-un-modele-preentraine.md)
4. [Projet : classer des avis clients](cours/09-texte-et-modeles-de-langue/04-projet-classer-des-avis-clients.md)

### 10. Mettre en ligne

Sortir le modèle du notebook et le garder en bonne santé.

1. [Sauvegarder et versionner un modèle](cours/10-mettre-en-ligne/01-sauvegarder-et-versionner-un-modele.md)
2. [L'exposer derrière une API](cours/10-mettre-en-ligne/02-l-exposer-derriere-une-api.md)
3. [Surveiller la dérive](cours/10-mettre-en-ligne/03-surveiller-la-derive.md)
4. [Projet final : ton modèle, de bout en bout](cours/10-mettre-en-ligne/04-projet-final-ton-modele-de-bout-en-bout.md)

<!-- /sommaire -->

## Lancer le site chez soi

```bash
python3 -m http.server 8000
```

Puis ouvre http://localhost:8000. Aucune installation n'est nécessaire.

## Modifier la formation

| Pour changer | Modifie |
|---|---|
| Le texte d'une leçon | son fichier dans `cours/` |
| Les titres, les modules, les durées | `source/programme.py` |
| Les exercices et les vidéos | `source/exercices.py` |
| Le glossaire | `source/glossaire.py` |

Ensuite, lance `python3 construire.py` : il met à jour le site et le programme ci-dessus.

Dans une leçon, un bloc ` ```python ` reçoit un bouton « Exécuter ». Un bloc ` ```python local ` n'en a pas : c'est pour le code qui a besoin d'un ordinateur, comme PyTorch.

## Sources et crédits

- Les vidéos appartiennent à leurs auteurs, dont le nom est affiché. Le site renvoie vers YouTube et ne les copie pas.
- La police [Inter](https://rsms.me/inter/) est distribuée sous licence SIL Open Font, jointe dans `static/polices/`.
- Les jeux de données réels (vins, iris, chiffres, tumeurs, diabète) viennent de [scikit-learn](https://scikit-learn.org/stable/datasets/toy_dataset.html). Tous les autres sont inventés, et la leçon le dit.
- Les exemples médicaux servent à apprendre. Ils ne donnent aucun avis médical.
