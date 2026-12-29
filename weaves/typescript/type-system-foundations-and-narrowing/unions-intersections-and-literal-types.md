---
id: ca3a67a5-7280-5b7b-bfab-3d7f093d0acb
slug: unions-intersections-and-literal-types
title: Unions, intersections, and literal types
summary: Union types (`A | B`) represent a value that can be one of several types, while intersection
  types (`A & B`) combine multiple types into a single type that has every required member of each part.
extractiveSummary: Union types (`A | B`) represent a value that can be one of several types, while intersection
  types (`A & B`) combine multiple types into a single type that has every required member of each part.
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
  - typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions
  - typescript/mapped-conditional-and-utility-types/template-literal-types-and-recursive-shapes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Unions, intersections, and literal types

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Type system foundations and narrowing on [Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Union types (`A | B`) represent a value that can be one of several types, while intersection types (`A & B`) combine multiple types into a single type that has every required member of each part. Literal types (`"open"`, `200`, `true`) pin a type down to one exact value, and tuples (`readonly [string, number]`) fix both array length and the type at each index.

## Core Rule

Use unions (`|`) for mutually exclusive variants, intersections (`&`) to combine compatible object shapes, `readonly` tuples for fixed positional pairs, and string literal unions instead of `enum` when you do not need emitted runtime objects.

## Key Steps

1. List every allowed string or number value in a literal union (for example `type Role = "viewer" | "editor" | "admin"`).
2. Compose orthogonal object traits with `&` (for example `Identifiable & Named`) while checking that shared keys have compatible types.
3. Declare fixed-position arrays as `readonly [T0, T1]` tuples so the compiler rejects `.push()` or index reassignment.
4. Use a string literal union instead of `enum` for tag sets when you want type-only declarations that emit no runtime JavaScript object.

## Watch Out

Intersecting incompatible types such as `string & number` (or two object types whose shared property has conflicting primitive types) produces `never` for the conflicting slot, making it impossible to construct a valid value. Also remember that TypeScript allows `.push()` on a mutable tuple `[string, number]` at compile time; marking the tuple `readonly` makes the compiler reject `.push()` and index reassignment, though `readonly` is erased at runtime.

## Diagrams

![Diagram contrasting union common-member access, intersection combined members, and zero-cost literal unions.](./assets/diagrams/unions-intersections-and-literal-types-picture-1.svg)

## Connections

- **Interactive lesson:** [Unions, intersections, and literal types on Quarry School](https://quarry.school/courses/typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types.md)
- **Previous in unit:** [Structural typing and type annotations](./structural-typing-and-type-annotations.md)
- **Next in unit:** [Type narrowing and discriminated unions](./type-narrowing-and-discriminated-unions.md)
- **Builds on:** [Structural typing and type annotations](../../typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md) — Combining named object types and primitive annotations into unions and intersections
- **Comes back in:** [Type narrowing and discriminated unions](../../typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions.md) — Representing `Shape` as a union of object variants with literal `kind` values.
- **Comes back in:** [Template literal types and recursive shapes](../../typescript/mapped-conditional-and-utility-types/template-literal-types-and-recursive-shapes.md) — Declaring string literal unions (such as `type EventVerb = "click" | "focus"`) whose members are interpolated into template literal types.
