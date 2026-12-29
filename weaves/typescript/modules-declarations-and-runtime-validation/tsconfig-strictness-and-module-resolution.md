---
id: e00ae402-fcb5-51c3-b3f5-a3ca4c647070
slug: tsconfig-strictness-and-module-resolution
title: TSConfig strictness and module resolution
summary: A `tsconfig.json` file controls TypeScript's type-checking strictness, module resolution, and
  JavaScript emit (by default TypeScript can emit JavaScript despite type errors unless `noEmitOnError`
  is enabled).
extractiveSummary: A `tsconfig.json` file controls TypeScript's type-checking strictness, module resolution,
  and JavaScript emit (by default TypeScript can emit JavaScript despite type errors unless `noEmitOnError`
  is enabled).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - modules-declarations-and-runtime-validation
tags:
- computing
- distilled-summary
- modules-declarations-and-runtime-validation
- quarry-school
- typescript
relationships:
  prerequisites: &id001
  - typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks
  - javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/modules-declarations-and-runtime-validation/declaration-files-ambient-types-and-module-augmentation
  - typescript/real-world-patterns-and-migration/migrating-javascript-codebases-incrementally
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# TSConfig strictness and module resolution

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Modules, declarations, and runtime validation on [Quarry School](https://quarry.school/courses/typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A `tsconfig.json` file controls TypeScript's type-checking strictness, module resolution, and JavaScript emit (by default TypeScript can emit JavaScript despite type errors unless `noEmitOnError` is enabled). Enabling `"strict": true` turns on the core strictness family (`strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `useUnknownInCatchVariables`, and `noImplicitThis`). Two additional strictness flags tighten indexed and optional checks: `noUncheckedIndexedAccess` adds `undefined` to every array index (`items[0]`) and index-signature lookup (`record[key]`), and `exactOptionalPropertyTypes` separates an omitted optional property from one explicitly assigned `undefined` (for example, `prefix?: string` allows omission and rejects `prefix: undefined` unless `undefined` is explicitly included in the property type).

## Core Rule

Start TypeScript projects with `"strict": true`, add `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`, match `moduleResolution` to your execution environment (`nodenext` for Node.js, `bundler` for bundlers), enable `verbatimModuleSyntax` when your source module syntax matches your runtime or bundler setup (it keeps ES imports from being rewritten to CommonJS `require` calls), and mark type-only imports with `import type`.

## Key Steps

1. Set `"strict": true`, `"noUncheckedIndexedAccess": true`, and `"exactOptionalPropertyTypes": true` in `tsconfig.json` `compilerOptions`.
2. Pick `"module": "nodenext"` and `"moduleResolution": "nodenext"` for Node.js code, or `"module": "esnext"` and `"moduleResolution": "bundler"` for bundled apps.
3. Enable `"verbatimModuleSyntax": true` when source module syntax matches your runtime or bundler, and mark imports of type-only exports with `import type` or inline `type` specifiers.
4. Handle `undefined` on indexed array or dictionary reads (with narrowing, optional chaining, or a default value) and omit optional keys rather than assigning explicit `undefined`.

## Watch Out

Assuming `"strict": true` enables `noUncheckedIndexedAccess` or `exactOptionalPropertyTypes` leaves both checks turned off because neither is part of the `strict` umbrella flag. Another frequent mistake under `"moduleResolution": "nodenext"` is omitting the `.js` extension in relative imports (`./user` instead of `./user.js`): TypeScript requires the emitted JavaScript extension so Node.js ESM can resolve the file.

## Diagrams

![Flowchart showing tsconfig.json configuring module resolution (nodenext or bundler), strict type checks (using resolved modules to produce type diagnostics), a decision checking whether type errors occurred with noEmitOnError enabled (stopping at Emit blocked when yes), and JavaScript emit (erasing import type and emitting JS when no; TypeScript can emit JavaScript despite type errors, and whether that JavaScript runs successfully depends on its runtime behavior).](./assets/diagrams/tsconfig-strictness-and-module-resolution-picture-1.svg)

## Connections

- **Interactive lesson:** [TSConfig strictness and module resolution on Quarry School](https://quarry.school/courses/typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution.md)
- **Next in unit:** [Declaration files, ambient types, and module augmentation](./declaration-files-ambient-types-and-module-augmentation.md)
- **Builds on:** [unknown, never, and strictNullChecks](../../typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks.md) — Narrow a possibly undefined indexed value before calling a string method.
- **Builds on:** [ES modules and testing basics](../../javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics.md) — Write relative imports with the `.js` extension that Node.js ESM will resolve after emit.
- **Comes back in:** [Declaration files, ambient types, and module augmentation](../../typescript/modules-declarations-and-runtime-validation/declaration-files-ambient-types-and-module-augmentation.md) — Enabling a `tsconfig.json` compiler option (`"declaration": true`) under `compilerOptions` to emit `.d.ts` files.
- **Comes back in:** [Migrating JavaScript codebases incrementally](../../typescript/real-world-patterns-and-migration/migrating-javascript-codebases-incrementally.md) — Enable full `strict` mode for the remaining strict checks.
