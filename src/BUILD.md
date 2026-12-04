# Build & lancement — GitJournal Electron

## Prérequis

```bash
pnpm install
```

## Lancer en développement

```bash
pnpm dev
# équivalent : NODE_ENV=development electron .
```
Les DevTools sont ouverts automatiquement.

## Lancer sans DevTools

```bash
pnpm start
# équivalent : electron .
```

## Construire un distributable

| Commande | Cible |
|---|---|
| `pnpm build` | plateforme courante |
| `pnpm build:mac` | macOS (.dmg + .zip) |
| `pnpm build:win` | Windows (.exe NSIS + portable) |
| `pnpm build:linux` | Linux (.AppImage + .deb) |

Les artefacts sont générés dans `dist/`.

> Les commandes `build` exécutent les tests automatiquement avant de packager.

## Numéro de version

La seule source du numéro de version est le champ `version` du `package.json` à la racine :

```json
"version": "4.x.x"
```

L'application (pied de page du journal), le journal Markdown généré par la CLI et electron-builder (nom des artefacts) le lisent depuis ce fichier, via `src/version.js` pour le code. Ne jamais écrire le numéro ailleurs.

Pour changer de version, `npm version patch|minor|major --no-git-tag-version` met à jour `package.json`.

## Tests

```bash
pnpm test
# équivalent : node --test src/server/server.test.js
```
