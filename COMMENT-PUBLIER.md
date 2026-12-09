# Mettre le repère sur GitHub — 4 étapes

**Tout est prêt. Il n'y a rien à installer, rien à taper en ligne de commande.**

Le fichier à déposer : **`le-repere.zip`** (208 Ko, 19 fichiers).

---

## 1. Créer le dépôt

Ouvrez : **https://github.com/new**

| Champ | Valeur exacte |
|---|---|
| **Repository name** | `le-repere` |
| **Description** | Le carnet qui mène aux sites |
| Public / Private | **Public** (nécessaire pour Pages en gratuit) |
| *Initialize this repository* | **ne rien cocher** — pas de README, pas de .gitignore |

→ **Create repository**

---

## 2. Déposer les fichiers

Sur la page du dépôt vide, cherchez le lien **« uploading an existing file »**.

*(ou : `Add file` → `Upload files`)*

**Glissez le contenu décompressé**, pas le zip :

1. Décompressez `le-repere.zip` sur votre bureau.
2. Sélectionnez **tout ce qu'il y a dedans** (les 4 éléments : `assets`, `etat`, `index.html`, `app.js`, `README.md`, `styles.css`).
3. Glissez-les dans la page GitHub.
4. En bas : message de commit → `Première version du repère`
5. **Commit changes**

⚠️ **Ne déposez pas le dossier `le-repere` lui-même** — GitHub créerait un sous-dossier et le site ne s'ouvrirait pas. **Déposez ce qu'il contient.**

---

## 3. Activer la page

`Settings` → dans la colonne de gauche, **`Pages`**

| Champ | Valeur |
|---|---|
| **Source** | `Deploy from a branch` |
| **Branch** | `main` |
| **Folder** | `/ (root)` |

→ **Save**

**Attendez 1 à 2 minutes.** L'adresse apparaîtra en haut de cette page :

```
https://franceinfo771-prog.github.io/le-repere/
```

---

## 4. Vérifier

Ouvrez l'adresse. Vous devez voir **« le repère »** avec le bloc jaune d'aperçu, les cartes de projets et **la carte « Les sites créés »** avec ses 5 boutons.

**Si vous voyez une 404 :** attendez encore une minute, puis rechargez. La première publication prend parfois cinq minutes.

---

# Où ça atterrit

```
github.com/franceinfo771-prog/le-repere          ← la trace
franceinfo771-prog.github.io/le-repere/          ← la page
```

---

# Ce qui garde la trace, concrètement

| Élément | Rôle |
|---|---|
| `etat/gueoula.md` | une fiche par site, datée |
| `etat/sites.json` | la liste, pour la machine |
| **Historique des commits** | chaque modification garde son auteur, sa date et son message |

**C'est ça, la trace :** pas un fichier écrasé, mais **l'empilement des versions**. Même si une fiche est mal réécrite un jour, la précédente reste dans l'historique.

---

# Et « un seul tableau de bord » ?

**Un dépôt. Une adresse.** `le-repere` devient la seule page vivante.

Les deux autres dépôts peuvent dormir :
- `tableau_de_bord2` — l'ancienne version du 19/11, encore en ligne
- `tableau_de_bord-archive` — privé, l'état du 20/11

**On ne les supprime pas tout de suite.** On vérifie d'abord que `le-repere` s'ouvre — puis on décidera.

---

*Préparé le 9 décembre 2026. Le repère n'écrit nulle part sauf dans le navigateur ; GitHub ne reçoit que ce que vous déposez.*
