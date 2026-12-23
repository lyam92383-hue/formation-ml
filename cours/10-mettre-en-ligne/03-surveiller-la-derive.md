# Surveiller la dérive

## Le monde change, pas le modèle

Un modèle garde la photo du monde de son entraînement. Les prix montent, les habitudes changent, un capteur est remplacé. Aucune erreur ne s'affiche : les réponses deviennent simplement moins bonnes.

## Deux sortes de changement

- **Les entrées changent** : tes nouveaux clients sont plus jeunes que ceux de l'entraînement.
- **Le lien change** : mêmes clients, mais ils ne réagissent plus pareil. C'est plus grave, car le modèle a appris une règle devenue fausse.

## Le voir sur un exemple

```python
import numpy as np
from sklearn.linear_model import LinearRegression

alea = np.random.default_rng(22)
def mois(n, age_moyen, effet):
    age = alea.normal(age_moyen, 12, n)
    return age.reshape(-1, 1), effet * age + 20 + alea.normal(0, 8, n)

X0, y0 = mois(2000, 40, 1.0)
modele = LinearRegression().fit(X0, y0)

for nom, age, effet in (('comme avant', 40, 1.0), ('clients plus âgés', 52, 1.0), ('comportement changé', 40, 1.4)):
    X, y = mois(1000, age, effet)
    print(f'{nom:<20} erreur {np.abs(y - modele.predict(X)).mean():.1f} | âge moyen {X.mean():.0f}')
```

```text
comme avant          erreur 6.2 | âge moyen 40
clients plus âgés    erreur 6.3 | âge moyen 52
comportement changé  erreur 16.2 | âge moyen 40
```

Le deuxième cas change les entrées sans abîmer les réponses. Le troisième les abîme beaucoup, alors que l'âge moyen n'a pas bougé. Surveiller les entrées est utile, mais ne remplace pas la vérification des réponses.

## Mesurer un changement d'entrées

Une moyenne ne voit pas tout. L'indice **PSI** compare deux répartitions, tranche par tranche :

```python
def psi(reference, nouvelles, tranches=10):
    bornes = np.quantile(reference, np.linspace(0, 1, tranches + 1)[1:-1])
    a = np.bincount(np.searchsorted(bornes, reference), minlength=tranches) / len(reference)
    b = np.bincount(np.searchsorted(bornes, nouvelles), minlength=tranches) / len(nouvelles)
    a, b = a.clip(1e-4), b.clip(1e-4)
    return ((b - a) * np.log(b / a)).sum()

ref = X0[:, 0]
print('même public      ', psi(ref, alea.normal(40, 12, 1000)).round(3))
print('un peu plus âgé  ', psi(ref, alea.normal(45, 12, 1000)).round(3))
print('nettement plus âgé', psi(ref, alea.normal(52, 12, 1000)).round(3))
print('même moyenne, plus étalé', psi(ref, alea.normal(40, 20, 1000)).round(3))
```

```text
même public       0.017
un peu plus âgé   0.15
nettement plus âgé 0.964
même moyenne, plus étalé 0.285
```

Un usage courant : sous 0,1, rien à signaler ; entre 0,1 et 0,25, à regarder ; au-delà, à comprendre. Ce sont des repères, pas des lois.

## Un tableau de surveillance

```python
def controle(reference, nouvelles):
    p = psi(reference, nouvelles)
    vides = np.isnan(nouvelles).mean()
    if vides > 0.05 or p > 0.25:
        return 'ALERTE'
    return 'à regarder' if p > 0.1 else 'ok'

for semaine, age in enumerate((40, 41, 44, 47, 52), 1):
    print('semaine', semaine, controle(ref, alea.normal(age, 12, 800)))
```

```text
semaine 1 ok
semaine 2 ok
semaine 3 à regarder
semaine 4 ALERTE
semaine 5 ALERTE
```

Surveille au minimum : la part de valeurs manquantes, la répartition des entrées, la répartition des **prédictions**, et l'erreur réelle dès que les vraies réponses arrivent.

## Quand l'alerte sonne

- Vérifie d'abord les données : une unité modifiée ou une colonne vide est plus fréquente qu'un vrai changement du monde.
- Compare le modèle à la référence simple sur les données récentes.
- Réentraîne si nécessaire, puis valide sur la période la plus récente avant de remplacer.
- Garde l'ancien modèle prêt à revenir.

## À toi

Dans `controle`, ajoute une alerte si la moyenne des prédictions du modèle s'éloigne de plus de 10 % de celle du départ.
