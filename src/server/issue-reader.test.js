import { test, describe, afterEach } from "node:test";
import assert from "node:assert";
import { readRepoVisibility } from "./lib/issue-reader.js";

const realFetch = globalThis.fetch;
const reply = (status, body = {}) => new Response(JSON.stringify(body), { status });

// Simule l'API : `withToken` / `anonymous` donnent la réponse selon la présence de l'en-tête Authorization
function mockFetch({ withToken, anonymous }) {
  globalThis.fetch = async (url, { headers }) => (headers.Authorization ? withToken() : anonymous());
}

describe("readRepoVisibility", () => {
  afterEach(() => (globalThis.fetch = realFetch));
  const args = { owner: "o", repo: "r" };

  test("public sans token", async () => {
    mockFetch({ anonymous: () => reply(200, { private: false }) });
    const s = await readRepoVisibility({ ...args, token: "" });
    assert.deepStrictEqual([s.visibility, s.tokenHasAccess], ["public", null]);
  });

  test("404 sans token : présumé privé", async () => {
    mockFetch({ anonymous: () => reply(404) });
    assert.strictEqual((await readRepoVisibility({ ...args, token: "" })).visibility, "private");
  });

  test("privé, token avec accès", async () => {
    mockFetch({ withToken: () => reply(200, { private: true }) });
    const s = await readRepoVisibility({ ...args, token: "t" });
    assert.deepStrictEqual([s.visibility, s.tokenHasAccess], ["private", true]);
  });

  test("privé, token sans accès", async () => {
    mockFetch({ withToken: () => reply(404), anonymous: () => reply(404) });
    const s = await readRepoVisibility({ ...args, token: "t" });
    assert.deepStrictEqual([s.visibility, s.tokenHasAccess], ["private", false]);
  });

  test("public, token invalide", async () => {
    mockFetch({ withToken: () => reply(401), anonymous: () => reply(200, { private: false }) });
    const s = await readRepoVisibility({ ...args, token: "t" });
    assert.deepStrictEqual([s.visibility, s.tokenHasAccess], ["public", false]);
    assert.match(s.detail, /invalide/);
  });

  test("GitHub injoignable", async () => {
    globalThis.fetch = async () => {
      throw new Error("offline");
    };
    assert.strictEqual((await readRepoVisibility({ ...args, token: "" })).visibility, "unknown");
  });
});
