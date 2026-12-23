# Projet : classer des avis clients

## Le but

Savoir si un avis est positif ou négatif, comprendre où le modèle se trompe, et l'améliorer sans changer d'algorithme.

## Les avis

On fabrique des avis à partir de modèles de phrases, avec un piège volontaire : la négation.

```python
import random

random.seed(1)
sujets = ['le produit', 'la livraison', 'le service', 'la qualité', 'l\'emballage', 'ce casque', 'la batterie']
bien = ['pratique', 'solide', 'rapide', 'impeccable', 'agréable', 'efficace']
mal = ['fragile', 'médiocre', 'inutilisable', 'horrible', 'pénible', 'minable']

def avis():
    s = random.choice(sujets)
    if random.random() < 0.5:
        return random.choice([
            (f'{s} est {random.choice(bien)}', 1),
            (f'{s} est {random.choice(mal)}', 0)])
    return random.choice([
        (f'{s} n\'est pas {random.choice(mal)}', 1),
        (f'{s} n\'est pas {random.choice(bien)}', 0)])

donnees = [avis() for _ in range(800)]
textes = [t for t, _ in donnees]
y = [e for _, e in donnees]
for t, e in donnees[:4]:
    print(e, t)
```

```text
1 la livraison n'est pas fragile
0 la qualité n'est pas efficace
0 la batterie est fragile
0 la qualité n'est pas efficace
```

## Découper sans tricher

Les mêmes phrases reviennent plusieurs fois. Avec un découpage au hasard, le modèle retrouverait au test des avis déjà vus. On groupe donc par phrase.

```python
from sklearn.model_selection import GroupShuffleSplit

print(len(set(textes)), 'phrases différentes sur', len(textes))
app, test = next(GroupShuffleSplit(1, test_size=0.3, random_state=0).split(textes, y, groups=textes))
T_app, y_app = [textes[i] for i in app], [y[i] for i in app]
T_test, y_test = [textes[i] for i in test], [y[i] for i in test]
```

```text
165 phrases différentes sur 800
```

## Compter les mots

```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

simple = make_pipeline(TfidfVectorizer(), LogisticRegression())
simple.fit(T_app, y_app)
print('mots seuls :', round(simple.score(T_test, y_test), 3))
```

```text
mots seuls : 0.391
```

C'est même pire que de répondre à pile ou face. « pratique » apparaît autant dans des avis positifs que dans « n'est pas pratique ». Pris un par un, les mots ne disent presque rien.

## Regarder les erreurs

```python
pred = simple.predict(T_test)
erreurs = [(t, v) for t, v, p in zip(T_test, y_test, pred) if v != p]
for t, v in erreurs[:5]:
    print('vrai', v, '|', t)
print('part d\'erreurs avec négation :', round(sum(' pas ' in t for t, _ in erreurs) / len(erreurs), 2))
```

```text
vrai 1 | le service est pratique
vrai 1 | la qualité n'est pas horrible
vrai 1 | le service n'est pas pénible
vrai 1 | la qualité n'est pas minable
vrai 1 | la batterie est pratique
part d'erreurs avec négation : 0.41
```

Lire vingt erreurs apprend souvent plus que relancer vingt réglages.

## Ajouter les paires de mots

```python
paires = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression(C=10))
paires.fit(T_app, y_app)
print('mots et paires :', round(paires.score(T_test, y_test), 3))

for t in ('le produit est pratique', 'le produit n\'est pas pratique', 'la batterie n\'est pas fragile'):
    print(paires.predict_proba([t])[0, 1].round(2), t)
```

```text
mots et paires : 1.0
0.96 le produit est pratique
0.07 le produit n'est pas pratique
0.95 la batterie n'est pas fragile
```

« pas pratique » devient une variable à part entière, et le modèle peut apprendre qu'elle est négative.

## La limite

```python
for t in ('je ne dirais pas que ce casque soit pratique', 'une merveille', 'génial, il casse au bout de deux jours'):
    print(paires.predict_proba([t])[0, 1].round(2), t)
```

```text
0.54 je ne dirais pas que ce casque soit pratique
0.51 une merveille
0.51 génial, il casse au bout de deux jours
```

Dans la première phrase, la négation est trop loin du mot. « merveille » n'a jamais été vu, et la troisième phrase est ironique : le modèle n'en sait rien. C'est là qu'un modèle de langue préentraîné, comme dans la leçon précédente, prend l'avantage.

## Pour aller plus loin

- Ajoute une troisième classe, « mitigé », avec des phrases comme « le produit est solide mais la livraison est lente ».
- Récupère de vrais avis en français, comme le jeu « Allociné », et compare cette chaîne à CamemBERT.
