---
title: Gitjournal
---

Tel le Petit Poucet, vous laissez des traces sur votre passage pendant que vous travaillez.

Gitjournal fait le reste.

Un petit caillou ? c'est le temps que vous avez passé à produire un commit. On le note ainsi [15] dans le nom ou la description du commit.

![](./assets/logcli.png)

<p class="liaison">ou</p>

![](./assets/logdesktop.png)

<p class="liaison">produisent</p>

![](./assets/logjournal.png)

Une miette de pain ? c'est un commentaire que vous ajoutez dans une des issues de votre projet Github.

![](./assets/issuegithub.png)

<p class="liaison">produit</p>

![](./assets/issuejournal.png)

## Sommaire

- [Configuration](configuration.md) : relier le journal à un repo et à vos identités Git
- [Format des commits](commits.md) : indiquer la durée et le statut d'une tâche dans un commit
- [Commentaires d&#39;issues](issues.md) : reprendre vos commentaires GitHub dans le journal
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

Pour retrouver un texte dans le journal, utilisez la recherche (`Ctrl-F`) :

- la casse (majuscules/minuscules) n'est pas prise en compte
- le texte cherché peut se trouver n'importe où (début, milieu ou fin d'un mot)
- `Entrée` passe à l'occurrence suivante ; arrivée à la fin du journal, la recherche reprend au début
- `Échap` ferme la recherche

Deux cases à cocher, tout en haut à droite, modifient l'affichage (elles sont mémorisées d'une ouverture à l'autre) :

- **ordre chronologique inverse** : les entrées les plus récentes sont en haut
- **version courte** : seuls les derniers jours du journal sont affichés

Le nombre de jours de la version courte se règle dans le fichier `.gitj` (3 par défaut). Ce sont des jours du journal, pas des jours du calendrier : si vous ne travaillez sur le projet qu'un jour par semaine, une version courte de 3 jours couvre les 3 dernières semaines.

```json
"numberOfDaysInShortVersion": 3
```

Le « Total du projet » reste calculé sur l'ensemble du journal.

Lorsqu'une entrée du journal a été générée automatiquement, il est possible d'accéder au commit sur github.com au moyen du bouton Git à l'extrémité de la ligne du journal.

## Publication

Lorsque le journal de travail doit être publié, il suffit de l'exporter en PDF (`Ctrl-E`).
