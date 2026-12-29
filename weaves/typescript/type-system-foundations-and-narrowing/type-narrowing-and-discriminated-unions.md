---
id: a995484b-42cd-5947-96f2-29696dfd9371
slug: type-narrowing-and-discriminated-unions
title: Type narrowing and discriminated unions
summary: Type narrowing is TypeScript's control-flow analysis refining a broad union type into a more
  specific type after runtime checks.
extractiveSummary: Type narrowing is TypeScript's control-flow analysis refining a broad union type into
  a more specific type after runtime checks.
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
  - typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types
  - javascript/values-functions-and-scope/control-flow-and-iteration
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks
  - typescript/functions-generics-and-inference/type-predicates-and-assertion-functions
  - typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Type narrowing and discriminated unions

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Type system foundations and narrowing on [Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Type narrowing is TypeScript's control-flow analysis refining a broad union type into a more specific type after runtime checks. Built-in type guards include `typeof` for primitives, `instanceof` for class instances, the `in` operator for object properties, and equality checks such as `===` or `!== null`.

## Core Rule

Give every variant in an object union a common literal tag (`kind` or `status`), narrow with `switch`, `typeof`, `in`, or `instanceof`, and guard the `default` branch with an `assertNever(value: never)` helper.

## Key Steps

1. Add a shared literal property such as `kind` to every member of an object union.
2. Use `typeof x === "string"` for primitives, `"prop" in obj` for distinguishing object shapes, and `err instanceof Error` for class instances.
3. Switch on `value.kind` so each `case` narrows `value` to the matching variant and permits access to its variant-specific properties.
4. Place `return assertNever(value)` in the `default` branch so adding a new variant triggers a compile-time error until handled.

## Watch Out

In JavaScript, `typeof null` returns `"object"`, so checking `if (typeof x === "object")` leaves `null` inside the narrowed type; always combine it with `x !== null`. Similarly, truthiness checks (`if (val)`) drop valid falsy values such as `0` and `""`.

## Diagrams

![Top-down flowchart showing switch on s.kind narrowing to Circle, Rect, or an exhaustive assertNever default branch.](./assets/diagrams/type-narrowing-and-discriminated-unions-picture-1.svg)

## Connections

- **Interactive lesson:** [Type narrowing and discriminated unions on Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions.md)
- **Previous in unit:** [Unions, intersections, and literal types](./unions-intersections-and-literal-types.md)
- **Next in unit:** [unknown, never, and strictNullChecks](./unknown-never-and-strict-null-checks.md)
- **Builds on:** [Unions, intersections, and literal types](../../typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types.md) — Representing `Shape` as a union of object variants with literal `kind` values.
- **Builds on:** [Control flow and loops](../../javascript/values-functions-and-scope/control-flow-and-iteration.md) — Using JavaScript conditionals and switch branches to narrow union values
- **Comes back in:** [unknown, never, and strictNullChecks](../../typescript/type-system-foundations-and-narrowing/unknown-never-and-strict-null-checks.md) — Using `typeof input === "string"` to narrow `unknown` before calling `input.trim()`.
- **Comes back in:** [Type predicates and assertion functions](../../typescript/functions-generics-and-inference/type-predicates-and-assertion-functions.md) — Combining `typeof`, `!== null`, and `in` checks before reading an object's fields.
- **Comes back in:** [Typed async, Promises, and error results](../../typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results.md) — Modeling typed Result outcomes with discriminated unions for async workflows
