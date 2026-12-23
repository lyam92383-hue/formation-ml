# Regrouper avec k-means

## Quand il n'y a pas de réponse

Jusqu'ici, chaque exemple avait une étiquette. Souvent, personne ne l'a donnée. L'apprentissage **non supervisé** cherche une organisation dans les données seules. k-means cherche `k` groupes de points proches les uns des autres.

## L'algorithme en deux gestes

- Attribuer chaque point au centre le plus proche.
- Déplacer chaque centre à la moyenne de ses points.

On recommence jusqu'à ce que rien ne bouge.

```python
import numpy as np

alea = np.random.default_rng(15)
X = np.vstack([alea.normal(c, 0.7, (60, 2)) for c in ([0, 0], [4, 1], [1.5, 4])])

centres = X[[0, 60, 120]]
for tour in range(10):
    distances = np.linalg.norm(X[:, None] - centres, axis=2)
    groupe = distances.argmin(axis=1)
    nouveaux = np.array([X[groupe == k].mean(axis=0) for k in range(3)])
    if np.allclose(nouveaux, centres):
        break
    centres = nouveaux
print('arrêt au tour', tour)
print(centres.round(2))
```

```text
arrêt au tour 2
[[0.15 0.05]
 [3.91 1.01]
 [1.49 4.  ]]
```

Les points ont été tirés autour de (0, 0), (4, 1) et (1.5, 4). Les centres trouvés en sont proches.

## Avec scikit-learn

```python
from sklearn.cluster import KMeans

km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
print(km.cluster_centers_.round(2))
print('taille des groupes', np.bincount(km.labels_))
print('un nouveau point va dans le groupe', km.predict([[3.5, 0.5]])[0])
```

```text
[[3.91 1.01]
 [1.49 4.  ]
 [0.15 0.05]]
taille des groupes [60 60 60]
un nouveau point va dans le groupe 0
```

Le résultat dépend du point de départ. `n_init=10` fait dix essais et garde le meilleur. Le numéro d'un groupe n'a aucun sens en soi : il peut changer d'un lancement à l'autre.

## Combien de groupes ?

L'**inertie**, somme des distances au carré, baisse toujours quand on ajoute des groupes. On cherche plutôt l'endroit où elle cesse de baisser vite. Le **score de silhouette** compare, pour chaque point, la distance à son groupe et au groupe voisin : plus il est proche de 1, mieux les groupes sont séparés.

```python
from sklearn.metrics import silhouette_score

for k in range(2, 7):
    m = KMeans(k, n_init=10, random_state=0).fit(X)
    print(k, 'groupes | inertie', round(m.inertia_), '| silhouette', round(silhouette_score(X, m.labels_), 2))
```

```text
2 groupes | inertie 619 | silhouette 0.46
3 groupes | inertie 176 | silhouette 0.66
4 groupes | inertie 150 | silhouette 0.55
5 groupes | inertie 128 | silhouette 0.44
6 groupes | inertie 106 | silhouette 0.35
```

## Normaliser avant

k-means mesure des distances. Avec un revenu en euros et un âge en années, seul le revenu compterait.

```python
from sklearn.preprocessing import StandardScaler

clients = np.array([[25, 21000], [60, 21500], [27, 24000], [62, 24500]])
print('brut      ', KMeans(2, n_init=10, random_state=0).fit_predict(clients))
print('normalisé ', KMeans(2, n_init=10, random_state=0).fit_predict(StandardScaler().fit_transform(clients)))
```

```text
brut       [1 1 0 0]
normalisé  [0 1 0 1]
```

Le premier regroupement suit le revenu, à quelques milliers d'euros près. Après normalisation, l'âge compte enfin, et les groupes changent : les jeunes d'un côté, les plus âgés de l'autre.

## Ses limites

- Il cherche des groupes ronds et de taille voisine. Pour des formes allongées, regarde `DBSCAN` ou `GaussianMixture`.
- Il trouve **toujours** `k` groupes, même dans du pur hasard.
- Une valeur extrême déplace un centre à elle seule.

## À toi

Donne à k-means 180 points tirés avec `alea.uniform(0, 4, (180, 2))`. Que vaut la silhouette pour 3 groupes ? Compare avec celle obtenue plus haut.
