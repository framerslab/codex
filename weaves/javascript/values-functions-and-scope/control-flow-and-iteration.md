---
id: 0b409623-71b4-5dd0-a34d-3e4763379205
slug: control-flow-and-iteration
title: Control flow and loops
summary: Control flow directs which statements run and how many times they repeat.
extractiveSummary: Control flow directs which statements run and how many times they repeat.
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
  prerequisites: &id001
  - javascript/values-functions-and-scope/bindings-primitives-and-strict-equality
  requires: *id001
  references: []
  seeAlso:
  - javascript/values-functions-and-scope/strings-numbers-math-and-dates
  - javascript/values-functions-and-scope/lexical-scope-closures-and-recursion
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  - react/components-jsx-and-rendering/conditional-ui-lists-and-keys
  - typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Control flow and loops

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Values, functions, and scope on [Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/control-flow-and-iteration/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/control-flow-and-iteration.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Control flow directs which statements run and how many times they repeat. JavaScript branches with `if`/`else`, `switch`, and the conditional operator (`?:`), combines boolean tests with short-circuiting `&&`, `||`, and nullish coalescing (`??`), and repeats work with `for`, `while`, and `for...of` loops controlled by `break` and `continue`.

## Core Rule

Use `??` for defaults when `0`, `false`, or `""` are valid inputs; end every non-empty `switch` case with `break` or `return`; and state what stops every loop before writing its body.

## Key Steps

1. Place `if` guard clauses at the top of a block to return or break on edge cases before the main body.
2. Pick `??` rather than `||` whenever `0`, `""`, or `false` should be preserved instead of replaced by a default.
3. Choose `for...of` when iterating over values in an array or string, and `for` or `while` when you control the counter.
4. Use `continue` to skip the rest of the current iteration and `break` to exit the innermost loop immediately.

## Watch Out

Omitting `break` inside a `switch` causes fall-through into the next `case` even when its label does not match. Similarly, writing `const count = input || 10` replaces a legitimate `0` with `10`; use `input ?? 10` instead.

## Diagrams

![Horizontal flowchart showing Init leading to Cond decision diamond; True goes to Body then Update and back to Cond; False goes to Exit.](./assets/diagrams/control-flow-and-iteration-picture-1.svg)

## Connections

- **Interactive lesson:** [Control flow and loops on Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/control-flow-and-iteration/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/control-flow-and-iteration.md)
- **Previous in unit:** [Bindings, primitives, and equality](./bindings-primitives-and-strict-equality.md)
- **Next in unit:** [Strings, numbers, Math, and dates](./strings-numbers-math-and-dates.md)
- **Builds on:** [Bindings, primitives, and equality](../../javascript/values-functions-and-scope/bindings-primitives-and-strict-equality.md) — Evaluating truthiness, falsy values, and strict equality comparisons
- **Comes back in:** [Scope, closures, and recursion](../../javascript/values-functions-and-scope/lexical-scope-closures-and-recursion.md) — Using block-scoped let bindings in for-loop headers
- **Comes back in:** [Maps, Sets, and JSON](../../javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization.md) — Using nullish coalescing (??) to initialize missing frequency counts
- **Comes back in:** [Conditional UI, lists, and keys](../../react/components-jsx-and-rendering/conditional-ui-lists-and-keys.md) — Using early returns, ternaries, and short-circuiting logical && safely for conditional UI
- **Comes back in:** [Type narrowing and discriminated unions](../../typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions.md) — Using JavaScript conditionals and switch branches to narrow union values
