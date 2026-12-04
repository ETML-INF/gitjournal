import { test, describe } from "node:test";
import assert from "node:assert";
import fs from "fs/promises";
import os from "os";
import path from "path";
import { loadProject, DEFAULT_SHORT_VERSION_DAYS } from "./lib/gitj-manager.js";

const minimal = { projectName: "p", me: "joe", columns: [{ label: "Date", source: "date" }], exceptions: [] };

async function tmpGitj(content) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gitj-"));
  const file = path.join(dir, "p.gitj");
  await fs.writeFile(file, JSON.stringify(content));
  return file;
}

describe("loadProject - numberOfDaysInShortVersion", () => {
  test("ajouté avec la valeur par défaut et enregistré si demandé", async () => {
    const file = await tmpGitj(minimal);
    const project = await loadProject(file, { persistDefaults: true });
    assert.strictEqual(project.numberOfDaysInShortVersion, DEFAULT_SHORT_VERSION_DAYS);
    const saved = JSON.parse(await fs.readFile(file, "utf-8"));
    assert.strictEqual(saved.numberOfDaysInShortVersion, DEFAULT_SHORT_VERSION_DAYS);
  });

  test("ajouté en mémoire seulement par défaut (CLI)", async () => {
    const file = await tmpGitj(minimal);
    const project = await loadProject(file);
    assert.strictEqual(project.numberOfDaysInShortVersion, DEFAULT_SHORT_VERSION_DAYS);
    const saved = JSON.parse(await fs.readFile(file, "utf-8"));
    assert.ok(!("numberOfDaysInShortVersion" in saved));
  });

  test("valeur existante conservée", async () => {
    const file = await tmpGitj({ ...minimal, numberOfDaysInShortVersion: 3 });
    assert.strictEqual((await loadProject(file)).numberOfDaysInShortVersion, 3);
  });
});
