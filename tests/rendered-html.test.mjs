import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("a página principal mantém o fluxo de geração de persona", async () => {
  const page = await readFile(new URL("app/page.tsx", root), "utf8");

  assert.match(page, /"use client"/);
  assert.match(page, /function generate\(/);
  assert.match(page, /buildPersona\(form\)/);
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /type FormData =/);
});

test("o layout fornece metadados com tipos do Next.js", async () => {
  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");

  assert.match(layout, /import type \{ Metadata \} from "next"/);
  assert.match(layout, /export const metadata: Metadata/);
  assert.match(layout, /lang="pt-BR"/);
});
