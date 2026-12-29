---
id: bc57bfd6-e584-5623-8744-61863afff9f5
slug: es-modules-and-testing-basics
title: ES modules and testing basics
summary: ECMAScript modules (ESM) organize JavaScript into isolated files that share values explicitly
  through static `export` and `import` declarations while running in strict mode by default.
extractiveSummary: ECMAScript modules (ESM) organize JavaScript into isolated files that share values
  explicitly through static `export` and `import` declarations while running in strict mode by default.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - asynchronous-javascript-and-modules
tags:
- asynchronous-javascript-and-modules
- computing
- distilled-summary
- javascript
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/asynchronous-javascript-and-modules/fetching-apis-cors-and-failures
  - javascript/values-functions-and-scope/lexical-scope-closures-and-recursion
  - javascript/objects-arrays-and-prototypes/error-handling-and-debugging
  requires: *id001
  references: []
  seeAlso:
  - javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro
  - backend-development/security-observability-and-scaling/api-security-and-testing-pyramids
  - react/routing-performance-and-tooling/profiling-memoization-and-tests
  - typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# ES modules and testing basics

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Asynchronous JavaScript and modules on [Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

ECMAScript modules (ESM) organize JavaScript into isolated files that share values explicitly through static `export` and `import` declarations while running in strict mode by default. Separating pure calculation modules from browser or I/O code allows unit tests to invoke each exported function directly with fixed inputs and check its return values or thrown errors.

## Core Rule

Prefer named exports (`export function ...`), keep core logic in pure functions separate from DOM or network calls, and cover normal cases, boundaries, and invalid inputs in unit tests.

## Key Steps

1. Place pure calculation helpers in their own module file (for example `pricing.js`) and expose them with `export function ...`.
2. Import them with explicit relative extensions (`import { applyDiscount } from "./pricing.js";`) in both browser module script tags (`type="module"`) and Node.js.
3. Write focused assertions covering a typical input, boundary and rounding edge cases (such as the lower percentage boundary and half-cent rounding in the `applyDiscount` example below), and invalid inputs (such as a percentage above the upper limit) that should throw.
4. Re-run the test file after editing the module to check every assertion against the updated code.

## Watch Out

Omitting the `.js` extension (`import { x } from "./pricing"`) fails in browsers and native Node.js ESM without a bundler. In addition, ES module imports are live read-only bindings, so reassigning an imported name throws a `TypeError`.

## Diagrams

![Flowchart showing pricing.js exporting its function to both app.js and pricing.test.js, with pricing.test.js producing PASS or FAIL.](./assets/diagrams/es-modules-and-testing-basics-picture-1.svg)

## Connections

- **Interactive lesson:** [ES modules and testing basics on Quarry School](https://quarry.school/courses/javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics.md)
- **Previous in unit:** [Fetching APIs, CORS, and failures](./fetching-apis-cors-and-failures.md)
- **Next in unit:** [Static types with TypeScript](./static-types-with-typescript-intro.md)
- **Builds on:** [Scope, closures, and recursion](../../javascript/values-functions-and-scope/lexical-scope-closures-and-recursion.md) — Isolating bindings inside module scope instead of global variables
- **Builds on:** [Error handling and debugging](../../javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md) — Validating invalid inputs by throwing RangeError and asserting failure
- **Comes back in:** [API security and contract tests](../../backend-development/security-observability-and-scaling/api-security-and-testing-pyramids.md) — Modular automated tests extend from unit assertions to full HTTP integration and contract verification.
- **Comes back in:** [Profiling, memoizing, and tests](../../react/routing-performance-and-tooling/profiling-memoization-and-tests.md) — Writing focused automated checks against observable behavior and expected outcomes
- **Comes back in:** [TSConfig strictness and module resolution](../../typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution.md) — Write relative imports with the `.js` extension that Node.js ESM will resolve after emit.
