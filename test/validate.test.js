import test from "node:test";
import assert from "node:assert/strict";
import { validateEnv, parseEnv } from "../src/validate.js";

const schema = {
  PORT: { type: "number", required: true },
  DEBUG: { type: "boolean", required: false },
  API_URL: { type: "url", required: true },
};

test("accepts valid values", () => {
  const r = validateEnv({ PORT: "3000", DEBUG: "true", API_URL: "https://example.com" }, schema);
  assert.equal(r.valid, true);
});

test("catches invalid values", () => {
  const r = validateEnv({ PORT: "abc", API_URL: "not-a-url" }, schema);
  assert.equal(r.valid, false);
  assert.equal(r.errors.length, 2);
});

test("catches missing required variables", () => {
  const r = validateEnv({}, schema);
  assert.deepEqual(r.errors, [
    "Missing required variable: PORT",
    "Missing required variable: API_URL",
  ]);
});

test("optional variables may be absent", () => {
  assert.equal(validateEnv({ PORT: "1", API_URL: "http://a.b" }, schema).valid, true);
});

test("parseEnv handles comments, quotes and blank lines", () => {
  const out = parseEnv('# c\n\nA=1\nB="two words"\nC=\'x\'\n');
  assert.deepEqual(out, { A: "1", B: "two words", C: "x" });
});
