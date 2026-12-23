# Projet : repérer les messages indésirables

## Le but

Construire un filtre qui lit un message et dit s'il est indésirable. Tu vas transformer du texte en nombres, entraîner un modèle, puis régler son seuil pour ne pas cacher de messages importants.

## Les messages

Pour un exemple qui tient dans la page, on fabrique des messages à partir de morceaux de phrases. Certains mots, comme « offre » ou « compte », apparaissent dans les deux catégories, comme dans la réalité.

```python
import random

random.seed(0)
debut_spam = ['Félicitations', 'Urgent', 'Dernière chance', 'Bonjour cher client', 'Offre exclusive']
corps_spam = ['vous avez gagné un téléphone', 'votre compte sera bloqué', 'recevez 500 euros gratuits',
              'crédit immédiat sans justificatif', 'votre colis attend un paiement']
fin_spam = ['cliquez vite ici', 'répondez maintenant', 'confirmez votre carte', 'offre valable ce soir']

debut_ok = ['Salut', 'Bonjour', 'Coucou', 'Bonjour à tous', 'Merci pour ton message']
corps_ok = ['la réunion est décalée à jeudi', 'je t\'envoie le compte rendu', 'on se retrouve à la gare',
            'le devis est en pièce jointe', 'ton colis est arrivé chez moi', 'j\'ai vu une offre de stage']
fin_ok = ['à demain', 'bonne journée', 'dis-moi si ça te va', 'réponds quand tu peux']

def message(a, b, c):
    return ' '.join([random.choice(a), random.choice(b), random.choice(c)])

textes = [message(debut_spam, corps_spam, fin_spam) for _ in range(150)]
textes += [message(debut_ok, corps_ok, fin_ok) for _ in range(450)]
y = [1] * 150 + [0] * 450
print(textes[0])
print(textes[-1])
```

```text
Bonjour cher client crédit immédiat sans justificatif cliquez vite ici
Merci pour ton message je t'envoie le compte rendu à demain
```

## Du texte aux nombres

`TfidfVectorizer` crée une colonne par mot. Un mot fréquent dans un message mais rare ailleurs reçoit un poids fort.

```python
from sklearn.feature_extraction.text import TfidfVectorizer

v = TfidfVectorizer()
M = v.fit_transform(textes[:3])
print(M.shape)
print(v.get_feature_names_out()[:8])
```

```text
(3, 25)
['500' 'attend' 'bonjour' 'ce' 'chance' 'cher' 'client' 'cliquez']
```

## Entraîner la chaîne complète

```python
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline

textes_train, textes_test, y_train, y_test = train_test_split(
    textes, y, test_size=0.3, random_state=0, stratify=y)

modele = make_pipeline(TfidfVectorizer(), LogisticRegression())
modele.fit(textes_train, y_train)
print(confusion_matrix(y_test, modele.predict(textes_test)))
```

```text
[[135   0]
 [  0  45]]
```

Un score parfait doit t'alerter, pas te réjouir. Ici, l'explication est simple : nos messages fabriqués se ressemblent tous. Les mêmes phrases reviennent à l'entraînement et au test.

## Essayer des messages nouveaux

C'est le vrai examen : des phrases que le générateur n'a jamais produites.

```python
nouveaux = [
    'Votre carte est bloquée, confirmez maintenant',
    'Le compte rendu de jeudi est en pièce jointe',
    'Peux-tu confirmer ton paiement pour le cadeau commun',
    'Gagnez un voyage gratuit ce soir',
]
for t, p in zip(nouveaux, modele.predict_proba(nouveaux)[:, 1]):
    print(round(p, 2), t)
```

```text
0.78 Votre carte est bloquée, confirmez maintenant
0.05 Le compte rendu de jeudi est en pièce jointe
0.13 Peux-tu confirmer ton paiement pour le cadeau commun
0.75 Gagnez un voyage gratuit ce soir
```

Regarde le troisième message : il est normal, mais il parle de paiement. C'est ce genre de cas qui départage un bon filtre d'un mauvais.

## Comprendre ses décisions

```python
mots = modele[0].get_feature_names_out()
poids = modele[1].coef_[0]
ordre = poids.argsort()
print('vers indésirable :', ', '.join(mots[ordre[-6:]]))
print('vers normal :', ', '.join(mots[ordre[:6]]))
```

```text
vers indésirable : carte, cliquez, vite, ici, un, votre
vers normal : est, demain, le, moi, la, ton
```

Lis toujours cette liste. Si un mot absurde pèse lourd, tes données ont un défaut.

## Choisir le seuil

Cacher un message important est pire que laisser passer une publicité. On exige donc une forte certitude, par exemple 0,8 au lieu de 0,5 :

```python
def filtrer(texte, seuil=0.8):
    p = modele.predict_proba([texte])[0, 1]
    return 'indésirable' if p >= seuil else 'boîte de réception'

for t in nouveaux:
    print(filtrer(t), '|', t)
```

```text
boîte de réception | Votre carte est bloquée, confirmez maintenant
boîte de réception | Le compte rendu de jeudi est en pièce jointe
boîte de réception | Peux-tu confirmer ton paiement pour le cadeau commun
boîte de réception | Gagnez un voyage gratuit ce soir
```

Les deux messages indésirables passent maintenant, de justesse. C'est le prix d'un seuil exigeant. Avec 0,7, ils seraient arrêtés, et les deux messages normaux resteraient visibles. Mais quatre messages ne suffisent pas pour choisir : il faudrait en étiqueter quelques centaines.

## Pour aller plus loin

- Ajoute à l'entraînement dix vrais messages, écrits par toi. Le résultat sur `nouveaux` change-t-il ?
- Cherche un jeu de SMS réels, comme « SMS Spam Collection », et relance la même chaîne. Il est en anglais, mais le code ne change pas.
