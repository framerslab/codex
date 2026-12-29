---
id: 195f3d0b-e04b-51b1-aa11-50a98024b492
slug: type-predicates-and-assertion-functions
title: Type predicates and assertion functions
summary: When built-in checks like `typeof` or `in` are repeated across a codebase, you can extract them
  into reusable user-defined type guards.
extractiveSummary: When built-in checks like `typeof` or `in` are repeated across a codebase, you can
  extract them into reusable user-defined type guards.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - functions-generics-and-inference
tags:
- computing
- distilled-summary
- functions-generics-and-inference
- quarry-school
- typescript
relationships:
  prerequisites: &id001
  - typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies
  - typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions
  - typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks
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

# Type predicates and assertion functions

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Functions, generics, and inference on [Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/type-predicates-and-assertion-functions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/type-predicates-and-assertion-functions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When built-in checks like `typeof` or `in` are repeated across a codebase, you can extract them into reusable user-defined type guards. A type predicate annotates a boolean function's return type as `value is Target`, telling TypeScript to narrow `value` to `Target` inside the `true` branch and exclude `Target` in the `false` branch where the original type allows that narrowing (for example, a value of type `unknown` remains `unknown` in the `false` branch).

## Core Rule

Verify every required runtime property inside a type predicate (`value is T`) so the runtime check matches the annotated type, and use explicit type annotations on assertion functions (`asserts value is T`) so control-flow analysis narrows the value along the continuing path.

## Key Steps

1. Write a boolean guard returning `value is Target` that verifies `typeof`, `!== null`, and every required field's runtime type.
2. Pass your type predicate directly to `array.filter(isTarget)` to narrow mixed arrays into `Target[]`.
3. Write an `asserts value is T` helper that throws an `Error` on failure when missing data should abort the current flow.
4. Let TypeScript 5.5+ infer simple predicates on concise checks like `(x) => x !== undefined`, and write explicit `value is T` signatures on structural object guards.

## Watch Out

TypeScript trusts the runtime body of a manually written `value is T` function without verifying that every property of `T` was actually checked; a sloppy predicate that forgets `typeof value.id === "number"` can let malformed objects pass as `User` and crash later. Also, assertion functions require an explicit type annotation (such as a `function` declaration or explicitly typed arrow variable) or TypeScript will refuse to narrow callers.

## Diagrams

![Horizontal diagram contrasting boolean type predicate branching (narrowing to User on true and excluding User on false where the original type allows narrowing) with throwing assertion function narrowing.](./assets/diagrams/type-predicates-and-assertion-functions-picture-1.svg)

## Connections

- **Interactive lesson:** [Type predicates and assertion functions on Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/type-predicates-and-assertion-functions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/type-predicates-and-assertion-functions.md)
- **Previous in unit:** [Contextual typing, as const, and satisfies](./contextual-typing-const-assertions-and-satisfies.md)
- **Builds on:** [Type narrowing and discriminated unions](../../typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions.md) — Combining `typeof`, `!== null`, and `in` checks before reading an object's fields.
- **Builds on:** [unknown, never, and strictNullChecks](../../typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks.md) — Narrowing `unknown` before reading fields and ruling out `undefined` before accessing `lead.name`.
- **Comes back in:** [Type erasure and runtime schema validation](../../typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation.md) — Writing a user-defined type guard with a `value is T` predicate (`isRecord`) to narrow `unknown` input to `Record<string, unknown>` before reading its fields.
