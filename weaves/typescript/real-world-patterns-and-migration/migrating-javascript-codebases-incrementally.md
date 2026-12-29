---
id: 54cc7a57-dd5c-53f9-82f5-0050df52423f
slug: migrating-javascript-codebases-incrementally
title: Migrating JavaScript codebases incrementally
summary: Moving an existing JavaScript codebase to TypeScript works in small, reversible steps rather
  than renaming every `.js` file to `.ts` in one pull request.
extractiveSummary: Moving an existing JavaScript codebase to TypeScript works in small, reversible steps
  rather than renaming every `.js` file to `.ts` in one pull request.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - real-world-patterns-and-migration
tags:
- computing
- distilled-summary
- quarry-school
- real-world-patterns-and-migration
- typescript
relationships:
  prerequisites: &id001
  - typescript/real-world-patterns-and-migration/classes-interfaces-and-variance
  - typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution
  requires: *id001
  references:
  - javascript
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Migrating JavaScript codebases incrementally

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Real-world patterns and migration on [Quarry School](https://quarry.school/courses/typescript/real-world-patterns-and-migration/migrating-javascript-codebases-incrementally/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/real-world-patterns-and-migration/migrating-javascript-codebases-incrementally.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Moving an existing JavaScript codebase to TypeScript works in small, reversible steps rather than renaming every `.js` file to `.ts` in one pull request. Begin by adding a `tsconfig.json` with `"allowJs": true` paired with either `"noEmit": true` (to type-check without emitting compiled output) or a separate `outDir` (to redirect compiled output into its own directory without overwriting source `.js` files) so the TypeScript compiler reads existing `.js` modules alongside new `.ts` files.

## Core Rule

Enable `allowJs` first, use `// @ts-check` and JSDoc to check legacy `.js` modules, convert files leaf-first from `.js` to `.ts`, tighten `noImplicitAny` -> `strictNullChecks` -> `strict` in stages, and use `// @ts-expect-error` instead of `// @ts-ignore` for temporary suppressions.

## Key Steps

1. Add `tsconfig.json` with `"allowJs": true` and `"noEmit": true` and run `tsc` in CI before renaming any files.
2. Add `// @ts-check` and JSDoc tags (`@typedef`, `@param`, `@returns`) to `.js` files so TypeScript checks their types in place.
3. Rename leaf utility modules from `.js` to `.ts` first so TypeScript callers that import them use their native type declarations.
4. Turn on strictness flags one milestone at a time (`noImplicitAny`, `strictNullChecks`, then `"strict": true`) and remove any temporary `// @ts-expect-error` directives once the underlying errors are fixed.

## Watch Out

Using `// @ts-ignore` during migration silences errors permanently even after the underlying type mismatch is fixed, hiding future diagnostics on that line. Use `// @ts-expect-error` instead: as soon as the error disappears, TypeScript flags the unused directive so you remove it. Avoid flipping `"strict": true` across a large untyped codebase in a single commit, which encourages sprinkling `any` casts everywhere to make the build pass.

## Diagrams

![Four-step pipeline moving from tsconfig with allowJs to ts-check with JSDoc, then leaf-first .js to .ts file conversion, and finally ratcheting strict compiler flags.](./assets/diagrams/migrating-javascript-codebases-incrementally-picture-1.svg)

## Connections

- **Interactive lesson:** [Migrating JavaScript codebases incrementally on Quarry School](https://quarry.school/courses/typescript/real-world-patterns-and-migration/migrating-javascript-codebases-incrementally/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/real-world-patterns-and-migration/migrating-javascript-codebases-incrementally.md)
- **Previous in unit:** [Classes, interfaces, and variance](./classes-interfaces-and-variance.md)
- **Builds on:** [TSConfig strictness and module resolution](../../typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution.md) — Enable full `strict` mode for the remaining strict checks.
