#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { parseEnvFile, validateEnv } from "../src/validate.js";

const { values } = parseArgs({
  options: {
    env: { type: "string", default: ".env" },
    schema: { type: "string", default: "env.schema.json" },
  },
});

const envPath = path.resolve(process.cwd(), values.env);
const schemaPath = path.resolve(process.cwd(), values.schema);

for (const [label, p] of [["Env", envPath], ["Schema", schemaPath]]) {
  if (!fs.existsSync(p)) {
    console.error(`${label} file not found: ${p}`);
    process.exit(1);
  }
}

const result = validateEnv(
  parseEnvFile(envPath),
  JSON.parse(fs.readFileSync(schemaPath, "utf8"))
);

if (!result.valid) {
  console.error("Environment validation failed:");
  for (const err of result.errors) console.error(`  - ${err}`);
  process.exit(1);
}
console.log("Environment validation passed.");
