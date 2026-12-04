---
title: Aide
---

GitJournal est un outil qui vous permet de rédiger votre journal de travail.
Il présente un avantage sur d'autres manières de faire : il peut intégrer automatiquement les commits d'un repo Git.

## Sommaire

- [Configuration](configuration.md) : relier le journal à un repo et à vos identités Git
- [Format des commits](commits.md) : indiquer la durée et le statut d'une tâche dans un commit
- [Commentaires d'issues](issues.md) : reprendre vos commentaires GitHub dans le journal
- [Colonnes configurables](colonnes.md) : choisir les colonnes affichées

## Fichier GitJournal

GitJournal stocke toutes les données relatives à un journal dans un fichier avec l'extension `.gitj`.
Il s'agit d'un fichier texte, donc éditable directement si nécessaire, mais surtout versionnable (et donc à placer dans le repo).

Lorsque vous démarrez GitJournal, le dernier fichier `.gitj` utilisé est automatiquement réouvert.

Un fichier `.gitj` s'utilise comme n'importe quel document spécifique à une application :

- Nouveau document (`Ctrl-N`)
- Ouverture d'un document existant (`Ctrl-O`)

## Édition manuelle

Le journal peut entièrement être édité manuellement :

- On ajoute une nouvelle entrée grâce au bouton « + »
- On édite une entrée existante en cliquant dessus

Toutes les modifications manuelles sont enregistrées automatiquement.

## Consultation

Lorsqu'une entrée du journal a été générée automatiquement, il est possible d'accéder au commit sur github.com au moyen du bouton Git à l'extrémité de la ligne du journal.

## Publication

Lorsque le journal de travail doit être publié, il suffit de l'exporter en PDF (`Ctrl-E`).
