# Réduire les dimensions avec l'ACP

## Trop de colonnes pour les voir

Avec 13 mesures par vin, impossible de tracer un graphique. Or beaucoup de colonnes se répètent en partie. L'**analyse en composantes principales** (ACP) fabrique de nouveaux axes, dans l'ordre d'importance, et permet de n'en garder que quelques-uns.

## L'idée en deux dimensions

```python
import numpy as np
from sklearn.decomposition import PCA

alea = np.random.default_rng(16)
taille = alea.normal(170, 9, 300)
envergure = taille * 1.02 + alea.normal(0, 3, 300)
P = np.column_stack([taille, envergure])

acp = PCA().fit(P)
print('directions'); print(acp.components_.round(2))
print('part de variance', acp.explained_variance_ratio_.round(3))
```

```text
directions
[[ 0.68  0.73]
 [ 0.73 -0.68]]
part de variance [0.976 0.024]
```

La première direction mélange les deux mesures : c'est « être grand ». La seconde est le petit écart entre les deux. Garder un seul axe fait perdre très peu d'information. Le signe d'une direction est arbitraire.

## Sur les vins

L'ACP suit les grandes variations. Sans normaliser, la colonne aux plus grands nombres prendrait toute la place.

```python
from sklearn.datasets import load_wine
from sklearn.preprocessing import StandardScaler

vins = load_wine()
X, y = vins.data, vins.target
print('sans normaliser', PCA(2).fit(X).explained_variance_ratio_.round(3))

X_norm = StandardScaler().fit_transform(X)
acp = PCA().fit(X_norm)
print('après', acp.explained_variance_ratio_[:5].round(3))
print('cumul', acp.explained_variance_ratio_.cumsum()[:8].round(2))
```

```text
sans normaliser [0.998 0.002]
après [0.362 0.192 0.111 0.071 0.066]
cumul [0.36 0.55 0.67 0.74 0.8  0.85 0.89 0.92]
```

## Voir 13 dimensions en 2

```python
import matplotlib.pyplot as plt

X2 = PCA(2).fit_transform(X_norm)
plt.figure(figsize=(7, 4))
for k, couleur, forme in ((0, '#3d5af3', 'o'), (1, '#e08a1e', 's'), (2, '#1f8a4c', '^')):
    plt.scatter(X2[y == k, 0], X2[y == k, 1], s=16, color=couleur, marker=forme, label=f'type {k + 1}')
plt.xlabel('Axe 1')
plt.ylabel('Axe 2')
plt.legend()
plt.show()
```

![Les vins projetés sur deux axes forment trois nuages bien séparés, un par type](../figures/acp.png)

L'ACP n'a jamais vu le type des vins. Pourtant, les trois groupes apparaissent.

## Donner un sens aux axes

```python
import pandas as pd

poids = pd.Series(acp.components_[0], index=vins.feature_names)
print(poids.sort_values(key=abs, ascending=False).head(4).round(2))
```

```text
flavanoids                      0.42
total_phenols                   0.39
od280/od315_of_diluted_wines    0.38
proanthocyanins                 0.31
dtype: float64
```

Un axe est un mélange de colonnes. On peut parfois le nommer, mais pas toujours.

## Quand s'en servir

- **Pour voir** : une première carte des données.
- **Pour alléger** : moins de colonnes, entraînement plus rapide.
- **Pour débruiter** : les derniers axes contiennent surtout du hasard.

L'ACP ignore la réponse à prédire. Un axe peu étalé peut être décisif, alors vérifie toujours le score avant et après. Pour des cartes de données plus tortueuses, t-SNE et UMAP existent, mais les distances entre leurs groupes ne se lisent pas au pied de la lettre.

## À toi

Combien d'axes faut-il pour garder 90 % de la variance ? `PCA(0.9)` les choisit pour toi : vérifie avec `n_components_`.
