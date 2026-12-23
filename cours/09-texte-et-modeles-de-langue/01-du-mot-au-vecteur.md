# Du mot au vecteur

## Compter ne suffit pas

Avec un-parmi-n, « chat » et « félin » sont aussi éloignés que « chat » et « tracteur ». On veut une représentation où les mots proches par le sens sont proches dans l'espace.

## L'idée : regarder les voisins

Un mot se reconnaît à ceux qui l'entourent. « chat » et « chien » apparaissent tous deux près de « dort », « mange » ou « jardin ». Comptons ces voisinages dans un tout petit texte :

```python
import numpy as np

phrases = '''le chat dort dans le jardin
le chien dort dans le jardin
le chat mange dans la cuisine
le chien mange dans la cuisine
le chat joue avec la balle
le chien joue avec la balle
le train roule vers la gare
le bus roule vers la gare
le train arrive dans la ville
le bus arrive dans la ville
le train part de la gare
le bus part de la gare'''.split('\n')

vides = {'le', 'la', 'de', 'dans', 'avec', 'vers'}
textes = [[m for m in p.split() if m not in vides] for p in phrases]
mots = sorted({m for t in textes for m in t})
rang = {m: i for i, m in enumerate(mots)}

C = np.zeros((len(mots), len(mots)))
for t in textes:
    for a in t:
        for b in t:
            if a != b:
                C[rang[a], rang[b]] += 1
print(len(mots), 'mots')
print('voisins de chat :', {m: int(C[rang['chat'], rang[m]]) for m in mots if C[rang['chat'], rang[m]]})
```

```text
15 mots
voisins de chat : {'balle': 1, 'cuisine': 1, 'dort': 1, 'jardin': 1, 'joue': 1, 'mange': 1}
```

Chaque ligne du tableau est déjà un vecteur : la liste des voisins d'un mot.

## Comparer avec le cosinus

```python
def cosinus(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

for a, b in (('chat', 'chien'), ('train', 'bus'), ('chat', 'train')):
    print(a, b, cosinus(C[rang[a]], C[rang[b]]).round(2))
```

```text
chat chien 1.0
train bus 1.0
chat train 0.0
```

« chat » et « chien » n'apparaissent jamais dans la même phrase, et pourtant leurs vecteurs se ressemblent : ils ont les mêmes voisins.

## Des vecteurs plus courts

Avec un vrai vocabulaire, le tableau aurait des dizaines de milliers de colonnes. On le compresse, comme avec l'ACP :

```python
from sklearn.decomposition import TruncatedSVD

V = TruncatedSVD(4, random_state=0).fit_transform(C)
print(V.shape)

def proches(mot, n=3):
    s = [(cosinus(V[rang[mot]], V[i]), m) for m, i in rang.items() if m != mot]
    return [m for _, m in sorted(s, reverse=True)[:n]]

print('le plus proche de chat :', proches('chat', 1))
print('le plus proche de train :', proches('train', 1))
```

```text
(15, 4)
le plus proche de chat : ['chien']
le plus proche de train : ['bus']
```

Ces vecteurs courts s'appellent des **plongements**, ou *embeddings*. Word2vec et GloVe suivent la même idée, avec des milliards de mots et des vecteurs de 100 à 300 nombres.

## Ce que cela permet

- **Chercher par le sens** : « voiture en panne » trouve un texte sur une « automobile à réparer ».
- **Partir de peu d'exemples** : le modèle sait déjà que deux mots se ressemblent.

## Deux limites

- **Un seul vecteur par mot** : « avocat » mélange le fruit et le métier. Les modèles à attention, dans la leçon suivante, donnent un vecteur qui dépend de la phrase.
- **Les préjugés du texte** : si les textes associent un métier à un genre, les vecteurs aussi.

## À toi

Ajoute deux phrases avec le mot « vélo », sur le modèle de « bus ». De quels mots devient-il proche ?
