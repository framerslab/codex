---
id: 36134818-2ce4-5bbb-b3a3-cfcc9266917d
slug: conditional-types-infer-and-distributivity
title: Conditional types, infer, and distributivity
summary: Conditional types (`T extends U ?
extractiveSummary: Conditional types (`T extends U ?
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
  - typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/mapped-conditional-and-utility-types/template-literal-types-and-recursive-shapes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Conditional types, infer, and distributivity

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Mapped, conditional, and utility types on [Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/conditional-types-infer-and-distributivity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/conditional-types-infer-and-distributivity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Conditional types (`T extends U ? X : Y`) act like type-level `if`/`else` expressions: if `T` is assignable to `U`, the type evaluates to `X`; otherwise it evaluates to `Y`. Combined with the `infer` keyword inside the type pattern on the right of `extends` (`T extends readonly (infer U)[] ? U : T`), conditional types unwrap inner types from arrays, promises, and functions.

## Core Rule

Declare `infer U` in the type pattern on the right of `extends` and use `U` in the true branch to extract inner types, use naked `T extends U` when you want union filtering via distribution, and wrap both sides as `[T] extends [U]` to disable distribution.

## Key Steps

1. Match wrapper types with `infer` (for example `T extends readonly (infer U)[] ? U : T`) to unwrap elements while passing non-arrays through unchanged.
2. Filter union members using distributive conditionals such as `type OnlyStrings<T> = T extends string ? T : never`.
3. Disable distribution by wrapping both sides in 1-tuples (`[T] extends [unknown] ? readonly T[] : never`) when the union should stay intact.
4. Reuse built-in conditional utilities (`Exclude`, `Extract`, `NonNullable`, `ReturnType`, `Parameters`) whenever they already express your logic.

## Watch Out

Passing `never` into a distributive conditional type like `type IsNever<T> = T extends never ? true : false;` returns `never`, not `true`, because `never` is the empty union with zero members to distribute over. To test for `never`, disable distribution with tuple wrapping: `type IsNever<T> = [T] extends [never] ? true : false`.

## Diagrams

![Decision flowchart comparing distributive conditional evaluation of naked T against non-distributive tuple-wrapped evaluation.](./assets/diagrams/conditional-types-infer-and-distributivity-picture-1.svg)

## Connections

- **Interactive lesson:** [Conditional types, infer, and distributivity on Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/conditional-types-infer-and-distributivity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/conditional-types-infer-and-distributivity.md)
- **Previous in unit:** [Utility types and custom mapped types](./built-in-utility-types-and-mapped-types.md)
- **Next in unit:** [Template literal types and recursive shapes](./template-literal-types-and-recursive-shapes.md)
- **Builds on:** [Utility types and custom mapped types](../../typescript/mapped-conditional-and-utility-types/built-in-utility-types-and-mapped-types.md) — Extracting a function's return type with `ReturnType`.
