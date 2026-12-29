---
id: 462fd9f9-4938-56a1-b5e9-6d3cdcb2974f
slug: generics-constraints-and-defaults
title: Generics, constraints, and defaults
summary: Generics parameterize functions, interfaces, and type aliases with type variables (`<T>`, `<A,
  B>`) so one implementation preserves the exact relationship between inputs and outputs across many types.
extractiveSummary: Generics parameterize functions, interfaces, and type aliases with type variables (`<T>`,
  `<A, B>`) so one implementation preserves the exact relationship between inputs and outputs across many
  types.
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
  - typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks
  - typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies
  - typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Generics, constraints, and defaults

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Functions, generics, and inference on [Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/generics-constraints-and-defaults/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/generics-constraints-and-defaults.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Generics parameterize functions, interfaces, and type aliases with type variables (`<T>`, `<A, B>`) so one implementation preserves the exact relationship between inputs and outputs across many types. Unlike `any` or `unknown`, a generic type parameter remembers the caller's concrete type and carries it through to the return value.

## Core Rule

Introduce a type parameter when callers need a type relationship across parts of a signature or an explicit type choice (such as `empty<T>(): T[]`), constrain it with `extends` to the smallest shape needed, and provide default type arguments on generic containers with a common default.

## Key Steps

1. Let TypeScript infer generic type arguments from function arguments instead of writing redundant `<string>` calls.
2. Add `extends SomeShape` whenever the generic body reads a property or calls a method on values of type `T`.
3. Use multiple type parameters (`<A, B>`) when two inputs are independent types that should stay distinct in the return value.
4. Attach `= DefaultType` to optional type parameters on generic interfaces and type aliases to keep common call sites concise.

## Watch Out

Writing a generic function like `function minLen<T extends HasLength>(obj: T): T { return { length: 0 }; }` fails to compile: even though `{ length: 0 }` matches `HasLength`, it does not satisfy arbitrary subtypes of `T` (such as `string` or `{ length: number; id: string }`). Also avoid pointless single-use type parameters like `function log<T>(x: T): void` when `unknown` works directly.

## Diagrams

![Horizontal flowchart showing an inferred or explicitly supplied type argument T checked against HasLen, using T in the return type or reporting a compile error.](./assets/diagrams/generics-constraints-and-defaults-picture-1.svg)

## Connections

- **Interactive lesson:** [Generics, constraints, and defaults on Quarry School](https://quarry.school/courses/typescript/functions-generics-and-inference/generics-constraints-and-defaults/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/functions-generics-and-inference/generics-constraints-and-defaults.md)
- **Previous in unit:** [Typed functions, overloads, and callbacks](./typed-functions-overloads-and-callbacks.md)
- **Next in unit:** [Contextual typing, as const, and satisfies](./contextual-typing-const-assertions-and-satisfies.md)
- **Builds on:** [Structural typing and type annotations](../../typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md) — Writing parameter and return annotations in a function signature, as in `(a: T, b: T): T` on `longer`.
- **Comes back in:** [Contextual typing, as const, and satisfies](../../typescript/functions-generics-and-inference/contextual-typing-const-assertions-and-satisfies.md) — Supplying type arguments to a generic type alias.
- **Comes back in:** [keyof, indexed access, and typeof](../../typescript/mapped-conditional-and-utility-types/keyof-indexed-access-and-typeof-operators.md) — Applying an `extends` constraint to the key parameter `K` in `pluck`.
