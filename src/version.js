import { createRequire } from "module";
const require = createRequire(import.meta.url);
export const VERSION = require("../package.json").version;

// Aide en ligne (GitHub Pages, dossier docs/ du repo)
export const HELP_URL = "https://etml-inf.github.io/gitjournal/";
