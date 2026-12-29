---
id: 22b372f1-0a7d-5e4e-8248-b5c73f1834ab
slug: contextual-typing-const-assertions-and-satisfies
title: Contextual typing, as const, and satisfies
summary: 'TypeScript infers types in two directions: bottom-up from values (often widening mutable object
  properties like `{ method: "GET" }` from `"GET"` to `string`) and top-down through contextual typing
  when a callback or...'
extractiveSummary: 'TypeScript infers types in two directions: bottom-up from values (often widening mutable
  object properties like `{ method: "GET" }` from `"GET"` to `string`) and top-down through contextual
  typing when a callback or...'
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
  - typescript/functions-generics-and-inference/generics-constraints-and-defaults
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/functions-generics-and-inference/type-predicates-and-assertion-functions
  - typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Contextual typing, as const, and satisfies

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Functions, generics, and inference on [Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript infers types in two directions: bottom-up from values (often widening mutable object properties like `{ method: "GET" }` from `"GET"` to `string`) and top-down through contextual typing when a callback or literal appears where a known type is expected. Widening, `as const`, and `satisfies` control whether inferred types stay at literal values or widen to general types.

## Core Rule

Rely on contextual typing for inline callbacks, add `as const` when literals and tuples must not widen at compile time, and use `satisfies` to check compatibility without replacing the expression's inferred type with the target type (the target can still influence inference through contextual typing, including whether literals widen).

## Key Steps

1. Omit parameter annotations on inline callbacks such as `names.map((name) => ...)` when TypeScript already knows the array's element type contextually.
2. Append `as const` to lookup tables and constant arrays so their literal properties and elements retain exact literal and compile-time readonly tuple types.
3. Chain `as const satisfies TargetType` on config maps to check compatibility against `TargetType` while keeping specific property keys.
4. Use `satisfies TargetType` instead of `as TargetType` to check compatibility against `TargetType` without replacing the expression's inferred type with `TargetType` (the target can still influence inference through contextual typing, including whether literals widen).

## Watch Out

Annotating `const routes: RouteMap = { health: ... }` supplies `Record<string, ...>` as the declared type, dropping the known keys `"health"` and `"login"` so `routes.health` loses its literal precision and `routes.typo` might not error under index signatures. Conversely, `as RouteMap` is a type assertion that can override missing fields; use `satisfies` to check compatibility against `RouteMap`.

## Diagrams

![Top-down flowchart comparing colon type annotation supplying the declared type, as const preserving compile-time readonly literals, and satisfies checking compatibility and influencing inference through contextual typing (where literal types may widen depending on the contextual type).](./assets/diagrams/contextual-typing-const-assertions-and-satisfies-picture-1.svg)

## Connections

- **Interactive lesson:** [Contextual typing, as const, and satisfies on Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies.md)
- **Previous in unit:** [Generics, constraints, and defaults](./generics-constraints-and-defaults.md)
- **Next in unit:** [Type predicates and assertion functions](./type-predicates-and-assertion-functions.md)
- **Builds on:** [Generics, constraints, and defaults](../../typescript/functions-generics-and-inference/generics-constraints-and-defaults.md) — Supplying type arguments to a generic type alias.
- **Comes back in:** [keyof, indexed access, and typeof](../../typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators.md) — Using `as const` to keep the numeric values in `HTTP_CODES` from widening to `number`.
