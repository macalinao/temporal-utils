# format-temporal

## 1.0.0

### Major Changes

- c650c97: Use Temporal 1.x directly. The utilities retain their existing exports and use `temporal-spec` for type-only imports and `temporal-polyfill/full` where they need Temporal at runtime. When using an API that checks Temporal constructor identity, create values with the same `Temporal` implementation as the utility.
  
  With the updated Zod version, generated schemas can reference standalone Temporal types through `$ref` and `$defs`. Zod uses the definition name for the type identifier and omits the legacy `id` keyword from the schema body.

## 0.6.1

### Patch Changes

- 57860cb: Fix `formatTemporal` dropping the month name for ISO-calendar `PlainYearMonth` and `PlainMonthDay` values (`2023-05` rendered as `"2023 "`). ISO values are now formatted in the calendar the formatter resolved to; non-ISO values keep their own calendar.

## 0.6.0

### Minor Changes

- d37303c: Switch to a shared Temporal loader that uses native Temporal when available and otherwise loads the polyfill.

### Patch Changes

- Updated dependencies [1798ec5]

## 0.5.4

### Patch Changes

- ef50cd9: Republish to fix an issue with the previous release. No functional changes.

## 0.5.3

### Patch Changes

- b8d4d2d: Pin `@biomejs/biome` to 2.4.5 to keep CI lint working with `@macalinao/biome-config`, which does not yet support Biome 2.5.

## 0.5.2

### Patch Changes

- 3452230: Fix npm publishing to use trusted publishing via OIDC

## 0.5.1

### Patch Changes

- f3d5140: Update publish config

## 0.5.0

### Minor Changes

- 815c5ea: Support JSONSchema

## 0.4.0

### Minor Changes

- 9195fc9: Upgrade to Zod v4

## 0.3.1

### Patch Changes

- 0f0519c: Update dependencies

## 0.3.0

### Minor Changes

- e253e2b: Update temporal to 0.3.0

## 0.2.0

### Minor Changes

- c726b05: Bump all dependencies

## 0.1.0

### Minor Changes

- cc7297a: Bump dependencies
