import fs from "node:fs";

export function parseEnv(content) {
  const parsed = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    parsed[key] = value;
  }
  return parsed;
}

export function parseEnvFile(filePath) {
  return parseEnv(fs.readFileSync(filePath, "utf8"));
}

function checkType(value, type = "string") {
  switch (type) {
    case "string": return value.length > 0;
    case "number": return value.trim() !== "" && !Number.isNaN(Number(value));
    case "boolean": return ["true", "false", "1", "0"].includes(value.toLowerCase());
    case "url":
      try { new URL(value); return true; } catch { return false; }
    default: return true;
  }
}

export function validateEnv(envValues, schema) {
  const errors = [];
  for (const [key, rule] of Object.entries(schema)) {
    const config = typeof rule === "string" ? { type: rule, required: true } : rule;
    const required = config.required ?? true;
    const type = config.type ?? "string";
    const value = envValues[key];

    if (value === undefined || value === "") {
      if (required) errors.push(`Missing required variable: ${key}`);
      continue;
    }
    if (!checkType(value, type)) {
      errors.push(`Invalid ${type} for ${key}: received "${value}"`);
    }
  }
  return { valid: errors.length === 0, errors };
}
