---
title: Colonnes configurables
---

[← Retour à l'aide](./)

Depuis la version 3, les colonnes du journal sont définies dans le fichier `.gitj` via la propriété `columns`.
Chaque colonne est un objet JSON avec les propriétés suivantes :

| Propriété | Obligatoire | Description |
|---|---|---|
| `label` | oui | Titre affiché dans l'en-tête du tableau |
| `source` | oui | Champ du commit à afficher (voir liste ci-dessous) |
| `field` | non | Champ éditable dans le formulaire. Si absent, la colonne est en lecture seule. |
| `format` | non | `date` (fr-CH), `duration` (Xh Ym), `badge` (encadré) |
| `regex` | non | Expression régulière appliquée à la valeur de `source` |
| `group` | non | Groupe de capture à extraire (défaut : 0 = match entier) |
| `flags` | non | Flags regex (défaut : `"s"` — dotall) |
| `type` | non | `select` ou `dropdown` pour afficher une liste déroulante dans le formulaire d'édition |
| `values` / `options` | non | Valeurs proposées dans la liste déroulante |

Pour ajouter une colonne personnalisée éditable, choisissez un nom de champ libre et utilisez-le à la fois dans `source` et `field`.
Les valeurs saisies sont enregistrées dans les entrées manuelles et dans les modifications de commits.

Exemple :

```json
{ "label": "Activité", "source": "activity", "field": "activity", "type": "select", "values": ["dev", "spec", "GP"] }
```

## Champs disponibles pour `source`

Les champs suivants sont disponibles pour `source` à partir de l'importation des commits :

| Champ | Contenu |
|---|---|
| `date` | Date du commit (ISO 8601) |
| `name` | Première ligne du message (titre), métadonnées extraites |
| `description` | Lignes suivantes du message (corps) |
| `duration` | Durée en minutes extraite du message (ex. `[45m]`, `[1h30]`) |
| `status` | Statut extrait du message (ex. `DONE`, `WIP`) |
| `author` | Nom de l'auteur du commit |
| `sha` | Hash SHA du commit |
| `url` | URL GitHub du commit |
