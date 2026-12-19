# temporal-orpc

## 2.0.0

### Major Changes

- c650c97: Use Temporal 1.x directly. The utilities retain their existing exports and use `temporal-spec` for type-only imports and `temporal-polyfill/full` where they need Temporal at runtime. When using an API that checks Temporal constructor identity, create values with the same `Temporal` implementation as the utility.
  
  With the updated Zod version, generated schemas can reference standalone Temporal types through `$ref` and `$defs`. Zod uses the definition name for the type identifier and omits the legacy `id` keyword from the schema body.

### Patch Changes

- Updated dependencies [c650c97]
  - temporal-zod@1.0.0

## 1.0.0

### Minor Changes

- 33d699a: New package: [oRPC](https://orpc.unnoq.com) support for Temporal types.

  oRPC generates its OpenAPI documents with its own `ZodToJsonSchemaConverter`,
  which re-implements the Zod → JSON Schema conversion rather than calling
  `z.toJSONSchema()`, so the metadata `temporal-zod` attaches to each validator is
  ignored — a Temporal validator is a `z.union([...])` underneath, and the
  converter emits a messy `anyOf` with no `format`/`pattern`.

  `temporal-orpc` exports `temporalJsonSchemaInterceptor`, which you pass to the
  converter so every Temporal validator renders as the correct string schema:

  ```typescript
  import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4";
  import { temporalJsonSchemaInterceptor } from "temporal-orpc";

  new ZodToJsonSchemaConverter({
    interceptors: [temporalJsonSchemaInterceptor],
  });
  ```

  It rewrites only the schemas in `temporalRegistry` — `temporal-zod`'s own
  validators — so your schemas are left entirely to oRPC, including ones you
  annotate the same way, such as
  `z.string().min(5).meta({ type: "string", format: "email" })`, which keeps the
  `minLength` oRPC derives from its checks.

  `temporal-zod` and `@orpc/zod` are peer dependencies: the interceptor has to
  consult the same registry instance your validators registered into, and it is
  typed against oRPC's own interceptor signature.

### Patch Changes

- Updated dependencies [33d699a]
  - temporal-zod@0.8.0
