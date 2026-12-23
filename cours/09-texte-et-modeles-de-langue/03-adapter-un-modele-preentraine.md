# Adapter un modèle préentraîné

## Ne pas repartir de zéro

Un grand modèle a déjà appris des régularités utiles sur des millions d'exemples. Avec quelques centaines des tiens, tu lui apprends ta tâche. C'est l'**apprentissage par transfert**.

## Le principe, en petit

Entraînons un réseau à reconnaître les dix chiffres sur 1000 images. Puis changeons de question : le chiffre est-il pair ou impair ? Et cette fois, on n'a que quelques exemples étiquetés.

```python
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
from sklearn.neural_network import MLPClassifier

X, y = load_digits(return_X_y=True)
X = X / 16
base = MLPClassifier((64,), learning_rate_init=0.005, max_iter=300, random_state=0).fit(X[:1000], y[:1000])

def caracteristiques(X):
    return np.maximum(0, X @ base.coefs_[0] + base.intercepts_[0])

print(caracteristiques(X[:1]).shape)
```

```text
(1, 64)
```

`caracteristiques` est la première partie du réseau, sans sa sortie. Elle transforme 64 pixels en 64 nouvelles variables, et on ne la modifie plus : elle est **gelée**.

```python
X_neuf, impair = X[1000:], y[1000:] % 2
alea = np.random.default_rng(0)

for n in (10, 30, 100):
    brut, transfert = [], []
    for _ in range(30):
        ordre = alea.permutation(len(impair))
        app, test = ordre[:n], ordre[n:]
        for liste, f in ((brut, lambda a: a), (transfert, caracteristiques)):
            m = LogisticRegression(max_iter=2000).fit(f(X_neuf[app]), impair[app])
            liste.append(m.score(f(X_neuf[test]), impair[test]))
    print(n, 'exemples | pixels bruts', round(np.mean(brut), 3), '| transfert', round(np.mean(transfert), 3))
```

```text
10 exemples | pixels bruts 0.699 | transfert 0.776
30 exemples | pixels bruts 0.837 | transfert 0.868
100 exemples | pixels bruts 0.887 | transfert 0.914
```

Le réseau n'a jamais appris ce qu'est un nombre pair. Mais ses variables décrivent déjà bien les chiffres, et la nouvelle question devient plus facile. Le gain est le plus grand quand les exemples sont rares, puis il diminue.

Il n'est pas automatique : si la nouvelle tâche ressemble peu à l'ancienne, le transfert peut même faire moins bien que les données brutes. Compare toujours aux deux.

## Avec un vrai modèle de langue

À faire sur ton ordinateur ou dans un notebook en ligne, après `pip install torch transformers`. Le modèle, CamemBERT, a été entraîné sur du français. Le premier lancement le télécharge.

```python local
import torch
from transformers import AutoModelForSequenceClassification, AutoTokenizer

nom = 'camembert-base'
decoupeur = AutoTokenizer.from_pretrained(nom)
modele = AutoModelForSequenceClassification.from_pretrained(nom, num_labels=2)

textes = ['Livraison rapide, je recommande', 'Très déçu, produit cassé']
lot = decoupeur(textes, padding=True, truncation=True, return_tensors='pt')
print(modele(**lot).logits.shape)  # torch.Size([2, 2])
```

Le **découpeur** transforme le texte en morceaux de mots, puis en numéros. Utilise toujours celui du modèle. À ce stade, les réponses sont au hasard : la dernière couche est neuve.

## Entraîner la fin seulement

```python local
for p in modele.parameters():
    p.requires_grad = False
for p in modele.classifier.parameters():
    p.requires_grad = True

etiquettes = torch.tensor([1, 0])
optimiseur = torch.optim.AdamW(modele.classifier.parameters(), lr=1e-3)
for etape in range(20):
    perte = modele(**lot, labels=etiquettes).loss
    optimiseur.zero_grad()
    perte.backward()
    optimiseur.step()
print(perte.item())
```

Deux exemples suffisent pour voir la mécanique, pas pour obtenir un bon modèle.

## Trois niveaux d'adaptation

- **Dernière couche seule** : rapide, peu gourmand. Commence par là.
- **Tout le modèle, avec un petit pas** comme 0,00002 : souvent meilleur, mais plus lourd. Un grand pas effacerait ce qu'il savait.
- **Quelques petites matrices ajoutées** : c'est l'idée de LoRA. Le modèle reste gelé et on entraîne très peu de paramètres.

## Avant d'adapter

Essaie d'abord plus simple : une régression logistique sur des mots, ou un modèle de langue à qui tu donnes une bonne consigne. Vérifie aussi la licence du modèle : tous ne permettent pas le même usage.

## À toi

Dans l'exemple des chiffres, entraîne la base sur seulement 100 images. Le transfert aide-t-il encore ?
