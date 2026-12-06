# env-guard

A zero-dependency Node.js CLI and library that validates `.env` files against a schema before your app starts. It catches missing or malformed environment variables early, instead of letting your app crash halfway through running.

## Why

A missing `DATABASE_URL` or a `PORT=abc` usually shows up as a confusing error at runtime. env-guard checks everything up front and tells you exactly what's wrong.

## Requirements

Node.js 18 or newer. No other dependencies.

## Usage

```bash
node bin/env-guard.js --env .env --schema env.schema.json
```

| Option | Default | Description |
|--------|---------|-------------|
| `--env` | `.env` | Path to the env file |
| `--schema` | `env.schema.json` | Path to the schema file |

The command exits with code `0` if validation passes and `1` if it fails, so you can use it in scripts and CI.

## Schema

```json
{
  "PORT": { "type": "number", "required": true },
  "DEBUG": { "type": "boolean", "required": false },
  "API_URL": "url"
}
```

Supported types: `string`, `number`, `boolean`, `url`.
Variables are required unless you set `"required": false`. A bare string like `"url"` is shorthand for a required variable of that type.

## Example output

```
Environment validation failed:
  - Invalid number for PORT: received "abc"
  - Missing required variable: API_URL
```

## Use as a library

```js
import { parseEnvFile, validateEnv } from "./src/validate.js";

const { valid, errors } = validateEnv(parseEnvFile(".env"), schema);
```

## Running the tests

```bash
npm test
```

## Roadmap

- Enum / allowed-values rules
- Default values
- TypeScript type declarations
- GitHub Actions CI

## Contributing

Issues and pull requests are welcome.

## License

MIT
