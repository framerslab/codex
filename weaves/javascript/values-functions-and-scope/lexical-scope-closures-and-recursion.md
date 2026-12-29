---
id: 80bf4b49-85e3-5445-8dc4-6166bb829a39
slug: lexical-scope-closures-and-recursion
title: Scope, closures, and recursion
summary: Lexical scope determines where a binding is visible from the structure of the source code, not
  from where a function is called.
extractiveSummary: Lexical scope determines where a binding is visible from the structure of the source
  code, not from where a function is called.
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
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  - javascript/values-functions-and-scope/control-flow-and-iteration
  requires: *id001
  references: []
  seeAlso:
  - javascript/objects-arrays-and-prototypes/prototypes-this-and-classes
  - javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics
  - react/state-events-and-forms/events-and-usestate-snapshots
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Scope, closures, and recursion

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Values, functions, and scope on [Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/lexical-scope-closures-and-recursion/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/lexical-scope-closures-and-recursion.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Lexical scope determines where a binding is visible from the structure of the source code, not from where a function is called. A closure pairs a function with its surrounding lexical environment so it retains access to outer bindings after the outer call returns, while recursion solves a problem by calling itself toward a stopping condition.

## Core Rule

Every inner function closes over the live bindings of its outer lexical scope, not a frozen snapshot. A terminating recursive function requires a reachable stopping condition and well-founded progress toward it across recursive calls.

## Key Steps

1. Trace a name lookup from the innermost block outward by where the function is written, never by where it is invoked.
2. Return an inner function from a factory when you need isolated private state per instance.
3. Declare `let` and `const` bindings before reading them in the same block, because reading a binding in its temporal dead zone throws a `ReferenceError`.
4. For a terminating recursive function, write the stopping base case first and verify that recursive calls make well-founded progress toward that base case.

## Watch Out

Using `var` in a `for (var i = 0; i < 3; i++)` loop shares one function-scoped `i` across every closure created inside the loop, so all callbacks read `3` later. Always use `let` in loop headers so each iteration gets its own fresh lexical binding. In recursion, forgetting the base case throws a `RangeError: Maximum call stack size exceeded`.

## Diagrams

![Top-down flowchart showing that calling nextA invokes the inner arrow function, which finds count in makeCounter's lexical environment. Lookup continues outward to Module or Global scope only if that environment lacks the binding.](./assets/diagrams/lexical-scope-closures-and-recursion-picture-1.svg)

## Connections

- **Interactive lesson:** [Scope, closures, and recursion on Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/lexical-scope-closures-and-recursion/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/lexical-scope-closures-and-recursion.md)
- **Previous in unit:** [Functions, arrows, and callbacks](./functions-arrow-syntax-and-higher-order-calls.md)
- **Builds on:** [Functions, arrows, and callbacks](../../javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md) — Returning an inner function value from an outer function call
- **Builds on:** [Control flow and loops](../../javascript/values-functions-and-scope/control-flow-and-iteration.md) — Using block-scoped let bindings in for-loop headers
- **Comes back in:** [Prototypes, this, and classes](../../javascript/objects-arrays-and-prototypes/prototypes-this-and-classes.md) — Inheriting bindings from the surrounding lexical scope in arrow functions
- **Comes back in:** [ES modules and testing basics](../../javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics.md) — Isolating bindings inside module scope instead of global variables
- **Comes back in:** [Events and useState snapshots](../../react/state-events-and-forms/events-and-usestate-snapshots.md) — Understanding how event handler closures capture the render's fixed state snapshot
