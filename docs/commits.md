---
title: Format des commits
---

[← Retour à l'aide](./)

GitJournal récupère les informations de durée et de statut de la tâche à partir des commits du repo local dans lequel le fichier `.gitj` se trouve.

Pour cela, il est nécessaire que le commit soit conforme au format suivant :

```
Nom du commit
[MM][Statut]
Description
```

Où :

- `MM` est la durée exprimée en minutes
- `Statut` est le statut de la tâche (`DONE` ou `WIP`)

## Exemple GitHub Desktop

![Commit dans GitHub Desktop](assets/github-desktop-commit.png)

## Exemple en ligne de commande

```bash
git commit -m "feat(utilisateurs): Editer le profil" -m "[45][DONE]" -m "Seulement pour l'utilisateur connecté"
```
