---
title: Commentaires d'issues
---

[← Retour à l'aide](./)

GitJournal peut aussi reprendre dans le journal vos commentaires sur les issues et les pull requests du repo GitHub (celui du remote `origin`).
Cette fonction est désactivée par défaut ; pour l'activer, ajoutez dans le fichier `.gitj` :

```json
"includeIssues": true
```

Les commentaires suivent le même formalisme que les commits pour la durée et le statut, par exemple :

```
[45][DONE] Tests concluants sur la régulation
```

- Seuls les crochets commençant par un chiffre sont reconnus, pour ne pas confondre les métadonnées avec les liens `[texte](url)` ou les cases à cocher `- [x]`.
- Contrairement aux commits, **tous vos commentaires sont repris**, même sans durée.
- L'entrée porte le numéro et le titre de l'issue (ex. `#12 Régulation`) ; le bouton à l'extrémité de la ligne ouvre le commentaire sur github.com.
- Seuls les commentaires dont l'auteur (login GitHub) figure dans `me` ou dans `githubUsers` sont repris. Si votre login GitHub diffère de votre nom Git, ajoutez-le :

  ```json
  "githubUsers": ["jdalton"]
  ```

- Les commentaires ne sont ni modifiables ni excluables dans GitJournal : pour corriger un commentaire, modifiez-le sur GitHub.

## Repo privé

Pour un repo privé, un token GitHub est nécessaire. Définissez-le dans le menu **Préférences** (token *fine-grained* avec la permission *Issues : Read-only*).
À défaut, GitJournal utilise `GH_TOKEN` / `GITHUB_TOKEN`, puis GitHub CLI (`gh auth token`).

Un repo public fonctionne sans token, dans la limite de 60 requêtes par heure.
