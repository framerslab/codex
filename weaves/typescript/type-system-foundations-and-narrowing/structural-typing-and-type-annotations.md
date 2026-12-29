---
id: 350dc20b-760c-5e2e-b28b-4d598890003a
slug: structural-typing-and-type-annotations
title: Structural typing and type annotations
summary: 'TypeScript checks type compatibility structurally: an object type is assignable to another whenever
  it provides all required properties with compatible types, compatible types for any present optional
  properties, and...'
extractiveSummary: 'TypeScript checks type compatibility structurally: an object type is assignable to
  another whenever it provides all required properties with compatible types, compatible types for any
  present optional properties, and...'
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
  - javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types
  - typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks
  - typescript/functions-generics-and-inference/generics-constraints-and-defaults
  - typescript/real-world-patterns-and-migration/classes-interfaces-and-variance
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Structural typing and type annotations

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Type system foundations and narrowing on [Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript checks type compatibility structurally: an object type is assignable to another whenever it provides all required properties with compatible types, compatible types for any present optional properties, and (for weak target types that have at least one property, all optional, and no index, call, or construct signatures) at least one property in common when the source is nonempty, regardless of their declared names. Primitive annotations (`string`, `number`, `boolean`) type scalar values, object shapes can be named with either `interface` or `type`, and `readonly` disallows property reassignment through that typed view.

## Core Rule

Let TypeScript infer obvious local variables, annotate function boundaries and shared object shapes, mark non-mutated fields `readonly`, and remember that excess property checks apply specifically to fresh object literals.

## Key Steps

1. Declare shared object contracts with `interface` or `type` and mark properties that callers must not overwrite as `readonly`.
2. Annotate function parameters explicitly so TypeScript checks every caller structurally against the expected shape.
3. Mark optional object fields with `?` (for example `label?: string`) when callers may omit them.
4. Pass fresh object literals directly to typed targets so the compiler reports undeclared keys at compile time.

## Watch Out

Passing a fresh literal `distanceFromOrigin({ x: 3, y: 4, label: "north" })` triggers an excess property error even though passing `beacon` succeeds. Also, `readonly` is a compile-time shallow constraint: it stops `p.x = 0` but does not freeze nested objects at runtime or block mutation through a separate mutable alias.

## Diagrams

![Decision flowchart showing fresh object literals checked for required properties, compatible types on required and present optional properties, required call and construct signatures, applicable index signatures, weak-type overlap where applicable (skipping empty object, index-signature-only sources, and global Object), and disallowed extra keys when the target type is eligible, while existing variables undergo the same structural checks without the fresh-literal excess-key check, reporting a compile error on mismatches.](./assets/diagrams/structural-typing-and-type-annotations-picture-1.svg)

## Connections

- **Interactive lesson:** [Structural typing and type annotations on Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md)
- **Next in unit:** [Unions, intersections, and literal types](./unions-intersections-and-literal-types.md)
- **Builds on:** [Static types with TypeScript](../../javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro.md) — Building on static type annotations and compiler checks introduced at the end of JavaScript
- **Builds on:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Reading `p.x` and `p.y` with dot notation to compute the distance from the origin.
- **Comes back in:** [Unions, intersections, and literal types](../../typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types.md) — Combining named object types and primitive annotations into unions and intersections
- **Comes back in:** [Typed functions, overloads, and callbacks](../../typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks.md) — Annotating function parameters and return types, as in `formatValue(input: number): string`.
- **Comes back in:** [Generics, constraints, and defaults](../../typescript/functions-generics-and-inference/generics-constraints-and-defaults.md) — Writing parameter and return annotations in a function signature, as in `(a: T, b: T): T` on `longer`.
- **Comes back in:** [Classes, interfaces, and variance](../../typescript/real-world-patterns-and-migration/classes-interfaces-and-variance.md) — Checking class instances and implements contracts structurally
