---
id: a20d253f-3394-528f-a815-99e30866a78a
slug: keyof-indexed-access-and-typeof-operators
title: keyof, indexed access, and typeof
summary: TypeScript derives new types directly from existing values and object shapes through three type
  operators.
extractiveSummary: TypeScript derives new types directly from existing values and object shapes through
  three type operators.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - mapped-conditional-and-utility-types
tags:
- computing
- distilled-summary
- mapped-conditional-and-utility-types
- quarry-school
- typescript
relationships:
  prerequisites: &id001
  - typescript/functions-generics-and-inference/generics-constraints-and-defaults
  - typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# keyof, indexed access, and typeof

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Mapped, conditional, and utility types on [Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript derives new types directly from existing values and object shapes through three type operators. In type position, `typeof value` extracts the static type of a variable or function, `keyof T` produces the union of all property keys of `T`, and indexed access (`T[K]`) reads the property type at key `K`. On a string index signature `{ [k: string]: V }`, `keyof` yields `string | number` because JavaScript coerces numeric keys to strings (`obj[0]` accesses `obj["0"]`).

## Core Rule

Use `typeof` in type position to query an identifier's static type, `keyof` to obtain valid property keys, and `T[K]` (or `Arr[number]` for arrays and tuples) to look up property or element types.

## Key Steps

1. Define constant tables with `as const` so `typeof TABLE` preserves exact literal values instead of widening to `string` or `number`.
2. Derive key unions with `type Key = keyof typeof TABLE` and value unions with `type Val = (typeof TABLE)[Key]`.
3. Constrain generic property helpers with `<T, K extends keyof T>` and return `T[K]` so callers get the specific field type.
4. Extract an array or tuple's element union with `type Elem = (typeof list)[number]`.

## Watch Out

In type position, `typeof` only works on identifiers and property paths, never on call expressions: writing `type Out = typeof getUser()` is invalid; write `ReturnType<typeof getUser>` instead. Similarly, `T[key]` inside a type expression requires a *type* between brackets; indexing with a runtime `const key = "host"` fails unless you write `T[typeof key]`.

## Diagrams

![Horizontal diagram showing typeof producing an object type from the runtime value HTTP_CODES, then keyof and indexed access deriving key and value unions.](./assets/diagrams/keyof-indexed-access-and-typeof-operators-picture-1.svg)

## Connections

- **Interactive lesson:** [keyof, indexed access, and typeof on Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators.md)
- **Next in unit:** [Utility types and custom mapped types](./built-in-utility-types-and-mapped-types.md)
- **Builds on:** [Generics, constraints, and defaults](../../typescript/functions-generics-and-inference/generics-constraints-and-defaults.md) — Applying an `extends` constraint to the key parameter `K` in `pluck`.
- **Builds on:** [Contextual typing, as const, and satisfies](../../typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies.md) — Using `as const` to keep the numeric values in `HTTP_CODES` from widening to `number`.
- **Comes back in:** [Utility types and custom mapped types](../../typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types.md) — Using `keyof T` to obtain the keys of `T` and `T[K]` to preserve each property's type in `Mutable<T>`.
