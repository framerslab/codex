---
id: 8b413554-1390-53f2-a5b4-757dc5a2da0c
slug: template-literal-types-and-recursive-shapes
title: Template literal types and recursive shapes
summary: Template literal types use JavaScript's backtick syntax at the type level (`` `on${Capitalize<EventVerb>}`
  ``) to construct string literal patterns from other string, number, or boolean literal types.
extractiveSummary: Template literal types use JavaScript's backtick syntax at the type level (`` `on${Capitalize<EventVerb>}`
  ``) to construct string literal patterns from other string, number, or boolean literal types.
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
  - typescript/mapped-conditional-and-utility-types/conditional-types-infer-and-distributivity
  - typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types
  requires: *id001
  references:
  - javascript
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Template literal types and recursive shapes

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Mapped, conditional, and utility types on [Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/template-literal-types-and-recursive-shapes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/template-literal-types-and-recursive-shapes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Template literal types use JavaScript's backtick syntax at the type level (`` `on${Capitalize<EventVerb>}` ``) to construct string literal patterns from other string, number, or boolean literal types. Whenever an interpolated slot holds a union, TypeScript expands every combination automatically and offers four intrinsic string helpers: `Uppercase`, `Lowercase`, `Capitalize`, and `Uncapitalize`.

## Core Rule

Use template literal types with intrinsic casing helpers for bounded string patterns, keep interpolated unions small to avoid combinatorial explosion, and place self-references in recursive type aliases inside deferred positions such as object properties, arrays, tuples, or conditional branches.

## Key Steps

1. Build prefixed or suffixed string unions with backticks (`` `on${Capitalize<EventVerb>}` ``) instead of hand-maintaining duplicate string lists.
2. Transform casing with the built-in intrinsic helpers `Uppercase<S>`, `Lowercase<S>`, `Capitalize<S>`, and `Uncapitalize<S>`.
3. Model recursive tree or JSON values by unioning primitive base cases with array and object containers that reference the alias.
4. Write recursive runtime traversals that narrow primitives (`value === null || typeof value !== "object"`), then `Array.isArray(value)`, then object values (`Object.values(value)`).

## Watch Out

Interpolating multiple large unions into one template literal multiplies their sizes together (three 50-item unions produce 125,000 members), hitting TypeScript's union-complexity limit and slowing down the editor. Similarly, direct self-reference without an array, object, or deferred conditional wrapper (`type Bad = Bad | string`) triggers a circular type error, and unbounded recursive conditional types hit TypeScript's recursion depth limit.

## Diagrams

![Horizontal diagram showing a string union expanding through a Capitalize template literal type into onClick and onFocus.](./assets/diagrams/template-literal-types-and-recursive-shapes-picture-1.svg)

## Connections

- **Interactive lesson:** [Template literal types and recursive shapes on Quarry School](https://quarry.school/courses/typescript/mapped-conditional-and-utility-types/template-literal-types-and-recursive-shapes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/mapped-conditional-and-utility-types/template-literal-types-and-recursive-shapes.md)
- **Previous in unit:** [Conditional types, infer, and distributivity](./conditional-types-infer-and-distributivity.md)
- **Builds on:** [Unions, intersections, and literal types](../../typescript/type-system-foundations-and-narrowing/unions-intersections-and-literal-types.md) — Declaring string literal unions (such as `type EventVerb = "click" | "focus"`) whose members are interpolated into template literal types.
