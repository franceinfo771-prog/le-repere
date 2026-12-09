# le repère

**Le carnet qui mène aux sites.**
Notion décide · le repère oriente · GitHub garde la trace.

---

## Ce qu'on vient faire ici

**Pas un tableau de tâches.** Le point de départ de chaque site créé : retrouver une adresse, voir l'état, savoir où reprendre.

C'est **un dépôt, une adresse** — pas un dépôt par projet.

---

## Où est quoi

| Chemin | Contenu |
|---|---|
| `index.html` · `app.js` · `styles.css` | La page. Trois fichiers, rien à installer. |
| `assets/fonts/` | Les polices, en local. Aucun appel à un service extérieur. |
| `etat/` | **Le relevé des sites : un fichier par site.** |

---

## Le rangement, pour que rien ne se mélange

**Une règle simple : un projet = un fichier dans `etat/`.**

```
etat/
  sites.json                     ← la vue d'ensemble (générée)
  gueoula.md                     ← un site, une fiche
  l-actualite-avec-recul.md
  hachkaba-sefarade.md
  mes-voyages-a-bon-prix.md
  le-repere.md
```

**Chaque fiche répond en cinq lignes :** type · état · adresse · date du relevé · ce qu'il faut savoir.

**Pourquoi ça ne se mélange pas :**

- Un site qui prend de l'ampleur a déjà sa fiche — il suffit d'y ajouter des lignes.
- Une fiche ne parle jamais d'un autre site.
- `sites.json` n'est qu'une **liste**, pas une source : la vérité est dans les fiches datées.

---

## Les trois états, et ce qu'ils veulent dire

| État | Signification |
|---|---|
| **en ligne** | Une adresse publique répond. |
| **prêt · jamais publié** | Le travail est fini ou suffisant, mais aucune adresse n'existe. |
| **terminé · archivé** | Clos. Conservé quelque part, pas forcément public. |
| **en construction** | Change encore. Ne pas citer son adresse comme définitive. |

---

## Règle de vérité

**Chaque affirmation du repère doit être vérifiable, avec une date.**

- Je n'écris pas « en ligne » si je ne l'ai pas vérifié, ou alors je dis **« recopiée, non revérifiée »**.
- Une adresse sans date ne vaut rien : dans six mois, personne ne saura si elle tient encore.
- Le repère **suit** Notion. Il ne le remplace pas et ne le corrige pas.

**Ce qui n'a pas sa place ici :** un rendez-vous inventé, une échéance annoncée, le nom d'une personne vivante.

---

## La chaîne

```
Notion  ──→  Arena  ──→  GitHub  ──→  le site
(décide)    (construit)  (garde)      (se visite)
```

Notion ne pousse pas vers GitHub : **pas de webhook sortant, pas d'écriture.** Le pont se fait par Arena, en deux gestes — produire le fichier, le déposer. Automatiser cette étape demande une GitHub Action installée une fois.

---

*Créé le 9 décembre 2026. Le contenu vient du suivi Notion lu le 9/12 et de l'`index-des-sites-crees.html` du 18 octobre, restauré de la corbeille de Drive le même jour.*
