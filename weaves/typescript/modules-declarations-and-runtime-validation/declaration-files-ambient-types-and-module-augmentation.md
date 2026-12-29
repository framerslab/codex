---
id: 4d8570d7-c395-586f-af98-a4ee1daf494b
slug: declaration-files-ambient-types-and-module-augmentation
title: Declaration files, ambient types, and module augmentation
summary: A declaration file (`.d.ts`) describes the types of compiled JavaScript modules or runtime globals
  without containing executable code.
extractiveSummary: A declaration file (`.d.ts`) describes the types of compiled JavaScript modules or
  runtime globals without containing executable code.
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
  - typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Declaration files, ambient types, and module augmentation

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Modules, declarations, and runtime validation on [Quarry School](https://quarry.school/courses/typescript/modules-declarations-and-runtime-validation/declaration-files-ambient-types-and-module-augmentation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/modules-declarations-and-runtime-validation/declaration-files-ambient-types-and-module-augmentation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A declaration file (`.d.ts`) describes the types of compiled JavaScript modules or runtime globals without containing executable code. Libraries written in TypeScript generate `.d.ts` files automatically when `"declaration": true` is enabled, while untyped JavaScript libraries commonly get community-maintained definitions from DefinitelyTyped under the `@types/*` npm scope (such as `@types/node` or `@types/lodash`), which TypeScript discovers automatically inside `node_modules/@types`.

## Core Rule

Install `@types/<pkg>` when a suitable package exists and the library lacks usable types, write minimal local ambient `declare module` shims for untyped libraries or assets, and make any declaration file used for module augmentation a module (for example with a top-level `import` or `export {}`).

## Key Steps

1. Check whether the dependency already bundles `.d.ts` files (via `types` in its `package.json`) before installing `@types/<pkg>`.
2. If no usable bundled types exist and a matching package is published on DefinitelyTyped, install `@types/<pkg>` as a dev dependency.
3. For an untyped internal library or asset extension (such as `*.css`), add a `.d.ts` file included by `tsconfig.json` with a `declare module` block.
4. To add custom fields to an existing library interface, create a `.d.ts` file that is a module (for example with `export {};` or a top-level `import`) followed by `declare module "<pkg>"` containing the interface additions.

## Watch Out

Writing `declare module "some-lib" { ... }` in a `.d.ts` file without a top-level `import` or `export` turns the file into a global ambient script: instead of augmenting `some-lib`, TypeScript treats your block as a brand-new ambient declaration that shadows and wipes out all of the library's real exports. Adding `import "some-lib";` or `export {};` at the top fixes it so declarations merge.

## Diagrams

![Decision flowchart showing exact-name ambient module lookup, disk resolution for TypeScript modules, bundled .d.ts files, @types packages, or in-program JS modules, TS2306 when a resolved TypeScript script is not a module, wildcard ambient module fallback when resolution yields no source file for the checker, TS7016 under noImplicitAny for an out-of-program JS file without declarations, unresolved module error when both fail, and module augmentation merging members into base module interfaces.](./assets/diagrams/declaration-files-ambient-types-and-module-augmentation-picture-1.svg)

## Connections

- **Interactive lesson:** [Declaration files, ambient types, and module augmentation on Quarry School](https://quarry.school/courses/typescript/modules-declarations-and-runtime-validation/declaration-files-ambient-types-and-module-augmentation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/modules-declarations-and-runtime-validation/declaration-files-ambient-types-and-module-augmentation.md)
- **Previous in unit:** [TSConfig strictness and module resolution](./tsconfig-strictness-and-module-resolution.md)
- **Next in unit:** [Type erasure and runtime schema validation](./type-erasure-and-runtime-schema-validation.md)
- **Builds on:** [TSConfig strictness and module resolution](../../typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution.md) — Enabling a `tsconfig.json` compiler option (`"declaration": true`) under `compilerOptions` to emit `.d.ts` files.
