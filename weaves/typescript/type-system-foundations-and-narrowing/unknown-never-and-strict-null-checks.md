---
id: 6eecb974-1ea1-5115-aada-4d66190c3203
slug: unknown-never-and-strict-null-checks
title: unknown, never, and strictNullChecks
summary: TypeScript's type hierarchy has a top type (`unknown`) and a bottom type (`never`).
extractiveSummary: TypeScript's type hierarchy has a top type (`unknown`) and a bottom type (`never`).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - type-system-foundations-and-narrowing
tags:
- computing
- distilled-summary
- quarry-school
- type-system-foundations-and-narrowing
- typescript
relationships:
  prerequisites: &id001
  - typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/functions-generics-and-inference/type-predicates-and-assertion-functions
  - typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution
  - typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# unknown, never, and strictNullChecks

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Type system foundations and narrowing on [Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript's type hierarchy has a top type (`unknown`) and a bottom type (`never`). Any value can be assigned to `unknown`, and TypeScript forbids calling methods or reading properties on `unknown` until you narrow it. By contrast, `never` represents a set with zero values: functions that always throw or loop forever return `never`, and `never` is assignable to every type.

## Core Rule

Keep `strictNullChecks` enabled, type unverified inputs as `unknown` instead of `any`, handle missing values with `?.` and `??`, and avoid the non-null assertion operator (`!`) except where a runtime invariant is already proven.

## Key Steps

1. Annotate unvalidated external inputs as `unknown` and narrow them with `typeof`, `in`, or schema guards before reading fields.
2. Include `| null` or `| undefined` explicitly in return types when a lookup may find nothing.
3. Chain nullable property reads with `?.` and provide fallback values for `null` or `undefined` with `??` rather than using the `!` assertion.
4. Use `never` for functions that always throw and for exhaustive branch verification.

## Watch Out

The postfix non-null assertion `profile!.name` tells TypeScript to drop `null` and `undefined` from the static type without emitting any runtime guard, so a `null` value throws `TypeError` at runtime. Likewise, writing `x: any` disables compiler errors on operations using `x` instead of requiring narrowing before use.

## Diagrams

![Diagram showing unknown at the top requiring narrowing, never at the bottom for impossible states, and any bypassing type checks.](./assets/diagrams/unknown-never-and-strict-null-checks-picture-1.svg)

## Connections

- **Interactive lesson:** [unknown, never, and strictNullChecks on Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks.md)
- **Previous in unit:** [Type narrowing and discriminated unions](./type-narrowing-and-discriminated-unions.md)
- **Builds on:** [Type narrowing and discriminated unions](../../typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions.md) — Using `typeof input === "string"` to narrow `unknown` before calling `input.trim()`.
- **Comes back in:** [Type predicates and assertion functions](../../typescript/functions-generics-and-inference/type-predicates-and-assertion-functions.md) — Narrowing `unknown` before reading fields and ruling out `undefined` before accessing `lead.name`.
- **Comes back in:** [TSConfig strictness and module resolution](../../typescript/modules-declarations-and-runtime-validation/tsconfig-strictness-and-module-resolution.md) — Narrow a possibly undefined indexed value before calling a string method.
- **Comes back in:** [Type erasure and runtime schema validation](../../typescript/modules-declarations-and-runtime-validation/type-erasure-and-runtime-schema-validation.md) — Typing decoded `JSON.parse` / `response.json()` payloads and `catch` errors as `unknown` instead of `any`, so property access requires narrowing first.
