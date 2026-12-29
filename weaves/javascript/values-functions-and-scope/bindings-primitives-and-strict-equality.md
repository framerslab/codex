---
id: ec12fbed-7485-576f-80ad-9bee6453c1e5
slug: bindings-primitives-and-strict-equality
title: Bindings, primitives, and equality
summary: JavaScript stores data in seven primitive types (string, number, bigint, boolean, undefined,
  symbol, and null) plus objects, accessed through block-scoped `const` and `let` bindings.
extractiveSummary: JavaScript stores data in seven primitive types (string, number, bigint, boolean, undefined,
  symbol, and null) plus objects, accessed through block-scoped `const` and `let` bindings.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - values-functions-and-scope
tags:
- computing
- distilled-summary
- javascript
- quarry-school
- values-functions-and-scope
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - javascript/values-functions-and-scope/control-flow-and-iteration
  - javascript/values-functions-and-scope/strings-numbers-math-and-dates
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  - javascript/objects-arrays-and-prototypes/error-handling-and-debugging
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Bindings, primitives, and equality

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Values, functions, and scope on [Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/bindings-primitives-and-strict-equality/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/bindings-primitives-and-strict-equality.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

JavaScript stores data in seven primitive types (string, number, bigint, boolean, undefined, symbol, and null) plus objects, accessed through block-scoped `const` and `let` bindings. Strict equality (`===`) compares both type and value without conversion, whereas loose equality (`==`) applies type-specific rules that handle special cases such as `null == undefined` without coercion and coerce other mismatched operands before comparing them.

## Core Rule

Use `const` by default, `let` when a binding must be reassigned, and prefer `===` / `!==` over `==` in application checks (use `==` only when contrasting coercion rules or matching `null == undefined`). Convert strings to numbers explicitly with `Number()` before arithmetic or numeric checks.

## Key Steps

1. Choose `const` for a binding whose reference stays fixed, or `let` if a later line reassigns it.
2. Inspect a value's runtime type with `typeof` (`typeof null` returns the historic string `"object"`, so test `value === null` directly).
3. Convert text input deliberately with `Number(text)` and check `Number.isNaN(n)` before computing.
4. Compare values with `===` and `!==` to check both type and value without coercion.

## Watch Out

Two classic equality traps catch learners: `NaN === NaN` is `false` (use `Number.isNaN(x)` instead), and `"" == 0` is `true` under loose equality because `==` converts both to numbers. Also watch `typeof null === "object"` and the truthiness of `"0"` (non-empty strings are truthy).

## Diagrams

![Decision flowchart showing that strict equality returns false on mismatched types while loose equality applies type-specific rules for special cases or coercion.](./assets/diagrams/bindings-primitives-and-strict-equality-picture-1.svg)

## Connections

- **Interactive lesson:** [Bindings, primitives, and equality on Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/bindings-primitives-and-strict-equality/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/bindings-primitives-and-strict-equality.md)
- **Next in unit:** [Control flow and loops](./control-flow-and-iteration.md)
- **Comes back in:** [Control flow and loops](../../javascript/values-functions-and-scope/control-flow-and-iteration.md) — Evaluating truthiness, falsy values, and strict equality comparisons
- **Comes back in:** [Strings, numbers, Math, and dates](../../javascript/values-functions-and-scope/strings-numbers-math-and-dates.md) — Recognizing immutable primitive strings and IEEE 754 number comparisons
- **Comes back in:** [Functions, arrows, and callbacks](../../javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md) — Distinguishing undefined from null when default parameter values apply
- **Comes back in:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Knowing what const locks and how strict equality compares references
- **Comes back in:** [Error handling and debugging](../../javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md) — Converting input with Number() and checking numeric validity before computing
