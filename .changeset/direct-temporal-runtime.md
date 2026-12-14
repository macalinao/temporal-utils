---
"format-temporal": major
"interval-temporal": major
"parse-temporal": major
"superjson-temporal": major
"temporal-orpc": major
"temporal-quarter-fns": major
"temporal-zod": major
---

Use Temporal 1.x directly. The utilities retain their existing exports and use `temporal-spec` for type-only imports and `temporal-polyfill/full` where they need Temporal at runtime. When using an API that checks Temporal constructor identity, create values with the same `Temporal` implementation as the utility.

With the updated Zod version, generated schemas can reference standalone Temporal types through `$ref` and `$defs`. Zod uses the definition name for the type identifier and omits the legacy `id` keyword from the schema body.
