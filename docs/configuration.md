---
title: Configuration
---

[← Retour à l'aide](./)

Aucune configuration n'est requise si vous voulez utiliser GitJournal sans référence à un repo.

Sinon, vous devez renseigner les champs `URL` et `Nom(s) d'utilisateur` lors de la création d'un document.
Ces champs vont permettre de sélectionner vos commits (si vous travaillez à plusieurs) et de créer des liens vers les commits.

## Plusieurs identités

Si vous committez sous plusieurs identités (ex. login GitHub et nom affiché), vous pouvez les saisir dans le champ `Nom(s) d'utilisateur Git` lors de la création, en les séparant par une virgule ou un point-virgule.
Vous pouvez aussi les lister dans le champ `me` du fichier `.gitj` :

```json
"me": ["JDalton", "Joe Dalton"]
```

GitJournal inclura alors les commits de toutes ces identités.

> Remarque : tous les commits sont pris en considération, indépendamment de la branche sur laquelle ils se trouvent.

## Affichage du journal

En haut à droite du journal, deux cases à cocher modifient l'affichage (elles sont mémorisées d'une ouverture à l'autre) :

- **ordre chronologique inverse** : les entrées les plus récentes sont en haut ;
- **version courte** : seuls les derniers jours du journal sont affichés.

Le nombre de jours de la version courte se règle dans le fichier `.gitj` (5 par défaut). Ce sont des jours du journal, pas des jours du calendrier : si vous ne travaillez sur le projet qu'un jour par semaine, une version courte de 5 jours couvre les 5 dernières semaines.

```json
"numberOfDaysInShortVersion": 3
```

Le « Total du projet » reste calculé sur l'ensemble du journal.
