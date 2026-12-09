# Anti-pub Freebox Pop

- **Type :** Projet
- **État :** arrêté sur son idée principale — 9 décembre 2026
- **Adresse :** (aucune)
- **Relevé le :** 9 décembre 2026
- **Repris de :** suivi Notion du 9/12/2026 + trace des recherches du 1/12/2026 (Google Doc).

## La phrase à garder

> « J'ai cru attraper une pub avant que la Pop diffuse. Impossible. Le PC est un frère du Player, pas son amont. »

## Pourquoi

```
antenne → Box → Player Pop → la télé
                 └→ tv.free.fr → le PC
```

Le PC est branché **à côté** du Player, pas en amont. Il ne peut jamais arriver avant lui.
Et pour reconnaître un jingle, le radar a besoin de **2,40 s** d'audio — donc il ne peut jamais se prononcer avant que le Player ait déjà commencé.

**Conséquence :** tout ce qui visait « avant la pub » était mort d'avance. L'OSD, le zap, le muet, les cinq versions V5.2 à V5.6.

## Ce qui a été du temps perdu

- V5.4, V5.5 (OSD), V5.6 (mode muet combiné) — construits au-dessus d'une idée fausse
- Le test manuel 16 ↔ 14, attendu du 2 au 5 décembre pour une suite qui n'avait plus de sens

## Ce qui, malgré tout, existe et fonctionne

- **Détection des pubs sur le PC seul** — 310 minutes de flux réel le 1/12/2026, **5 tunnels sur 5 détectés, 0 faux départ, précision 99,71 %**.
- Ce radar **dit** la pub. Il ne la devance pas. C'est utile autrement : savoir qu'une coupure est en cours, couper le son.
- Le PC peut commander la Pop **en retard** — pas anormal, simplement sans le bénéfice espéré.

## Décision

**Le 1/12/2026**, la ligne Notion annonçait : « reste : IP du Player relevée à la maison, puis test 16 ↔ 14 ».
**Cette suite n'existe plus.** Le 9/12, la raison est nommée : le sens du signal rend l'anticipation impossible.

**Ne pas reconstruire cette idée.** Si elle revient, relire cette fiche d'abord.
