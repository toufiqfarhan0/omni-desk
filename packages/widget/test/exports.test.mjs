import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

test("omnidesk-voice ESM bundle exports public API", async () => {
  const mod = await import("../dist/index.mjs");
  assert.equal(typeof mod.OmniDeskWidget, "function");
  assert.equal(typeof mod.VoiceWidget, "function");
  assert.equal(typeof mod.initOmniDeskWidget, "function");
  assert.equal(typeof mod.AssemblyAIVoiceClient, "function");

  const client = new mod.AssemblyAIVoiceClient({});
  assert.equal(typeof client.start, "function");
  assert.equal(typeof client.stop, "function");
  assert.equal(typeof client.sendEmailInput, "function");
});

test("omnidesk-voice CJS bundle exports public API", () => {
  const cjs = require("../dist/index.js");
  assert.equal(typeof cjs.OmniDeskWidget, "function");
  assert.equal(typeof cjs.AssemblyAIVoiceClient, "function");
});
