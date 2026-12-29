---
id: 27cb7cd3-3c2d-5414-a435-9ed40a09414a
slug: built-in-utility-types-and-mapped-types
title: Utility types and custom mapped types
summary: 'TypeScript includes a standard library of utility types that transform existing shapes: `Partial<T>`,
  `Required<T>`, and `Readonly<T>` adjust top-level property modifiers; `Pick<T, K>` and `Omit<T, K>`
  select or drop...'
extractiveSummary: 'TypeScript includes a standard library of utility types that transform existing shapes:
  `Partial<T>`, `Required<T>`, and `Readonly<T>` adjust top-level property modifiers; `Pick<T, K>` and
  `Omit<T, K>` select or drop...'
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
  - typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/mapped-conditional-and-utility-types/conditional-types-infer-and-distributivity
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Utility types and custom mapped types

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Mapped, conditional, and utility types on [Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript includes a standard library of utility types that transform existing shapes: `Partial<T>`, `Required<T>`, and `Readonly<T>` adjust top-level property modifiers; `Pick<T, K>` and `Omit<T, K>` select or drop keys; `Record<K, V>` maps a key union to a value type; and `Parameters<F>` and `ReturnType<F>` inspect function signatures.

## Core Rule

Reach for built-in utilities (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `Parameters`, `ReturnType`) before writing custom mapped types, and use `-readonly`, `-?`, or `as` key remapping when you need a tailored transformation.

## Key Steps

1. Compose `Partial<Pick<Model, ...>>` for update payloads so only editable fields can be patched.
2. Use `Parameters<typeof fn>` and `ReturnType<typeof fn>` when wrapping an existing function without duplicating its signature.
3. Write `{ -readonly [K in keyof T]: T[K] }` or `{ [K in keyof T]-?: T[K] }` to strip `readonly` or optional modifiers.
4. Remap keys with `[K in keyof T as ...]` (or remap unwanted keys to `never`) to derive renamed or filtered object types.

## Watch Out

`Pick<Task, "titel">` catches the misspelled key immediately because `Pick` constrains `K extends keyof T`, whereas `Omit<Task, "titel">` compiles silently without removing anything because `Omit` accepts any property key. `Readonly<T>` and `Partial<T>` are shallow: they modify only top-level properties and leave nested object properties unchanged.

## Diagrams

![Horizontal pipeline showing a mapped type iterating keys of T, updating modifiers, remapping keys with as, and outputting a derived type.](./assets/diagrams/built-in-utility-types-and-mapped-types-picture-1.svg)

## Connections

- **Interactive lesson:** [Utility types and custom mapped types on Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types.md)
- **Previous in unit:** [keyof, indexed access, and typeof](./keyof-indexed-access-and-typeof-operators.md)
- **Next in unit:** [Conditional types, infer, and distributivity](./conditional-types-infer-and-distributivity.md)
- **Builds on:** [keyof, indexed access, and typeof](../../typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators.md) — Using `keyof T` to obtain the keys of `T` and `T[K]` to preserve each property's type in `Mutable<T>`.
- **Comes back in:** [Conditional types, infer, and distributivity](../../typescript/mapped-conditional-and-utility-types/conditional-types-infer-and-distributivity.md) — Extracting a function's return type with `ReturnType`.
