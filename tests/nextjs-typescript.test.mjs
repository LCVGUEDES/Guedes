import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("usa os comandos oficiais do Next.js", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("package.json", root), "utf8"),
  );

  assert.equal(packageJson.scripts.dev, "next dev");
  assert.equal(packageJson.scripts.build, "next build");
  assert.equal(packageJson.scripts.start, "next start");
  assert.equal(packageJson.engines.node, "22.x");
  assert.equal(packageJson.dependencies.next, "16.2.6");
  assert.equal(packageJson.devDependencies.typescript, "5.9.3");
  assert.equal(packageJson.dependencies.vinext, undefined);
  assert.equal(packageJson.devDependencies.vite, undefined);
});

test("mantém TypeScript estrito no App Router", async () => {
  const [tsconfig, page, layout] = await Promise.all([
    readFile(new URL("tsconfig.json", root), "utf8"),
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
  ]);
  const config = JSON.parse(tsconfig);

  assert.equal(config.compilerOptions.strict, true);
  assert.equal(config.compilerOptions.allowJs, false);
  assert.match(page, /type FormData =/);
  assert.match(layout, /import type \{ Metadata \} from "next"/);
});

test("não mantém artefatos do adaptador Vinext", async () => {
  const packageJson = await readFile(new URL("package.json", root), "utf8");
  assert.doesNotMatch(packageJson, /vinext|wrangler|@cloudflare\/vite-plugin/);
});
