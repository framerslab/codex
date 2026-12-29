---
id: 75f00f4f-1e81-5365-b68e-ef85ad15e516
slug: functions-arrow-syntax-and-higher-order-calls
title: Functions, arrows, and callbacks
summary: Functions in JavaScript are first-class values that you can declare with `function`, assign as
  expressions, or write concisely with arrow syntax (`=>`).
extractiveSummary: Functions in JavaScript are first-class values that you can declare with `function`,
  assign as expressions, or write concisely with arrow syntax (`=>`).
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
  - javascript/values-functions-and-scope/strings-numbers-math-and-dates
  - javascript/values-functions-and-scope/bindings-primitives-and-strict-equality
  requires: *id001
  references: []
  seeAlso:
  - javascript/values-functions-and-scope/lexical-scope-closures-and-recursion
  - javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce
  - javascript/dom-and-browser-events/events-bubbling-and-delegation
  - backend-development/http-and-rest-api-design/middleware-pipelines-and-validation
  - react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks
  - typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Functions, arrows, and callbacks

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Values, functions, and scope on [Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Functions in JavaScript are first-class values that you can declare with `function`, assign as expressions, or write concisely with arrow syntax (`=>`). Because functions can be passed as arguments and returned as results, higher-order functions separate reusable control patterns from the specific callback operation run on each input.

## Core Rule

Pass a callback by name (`fn`), not as a call (`fn()`); write explicit `return` inside braced arrow bodies; and wrap object-literal implicit returns in parentheses (`() => ({ ok: true })`).

## Key Steps

1. Define small pure helper functions with clear parameter names and default values where sensible.
2. Use expression-body arrows `(x) => x * 2` for one-liners and block-body arrows with `return` for multi-step logic.
3. Pass the function reference itself (`applyTwice(addThree, 4)`) to a higher-order function so the receiver decides when and how many times to call it.
4. Check that every braced function path returns a value when callers expect one (otherwise JavaScript returns `undefined`).

## Watch Out

Writing `const makeUser = (name) => { name };` returns `undefined` because JavaScript parses `{ ... }` as a function block, not an object literal. Wrap the object in parentheses: `(name) => ({ name })`. Calling a callback prematurely as `applyTwice(addThree(4), 4)` passes `7` instead of a function and throws a `TypeError`.

## Diagrams

![Horizontal flowchart showing callback and input nodes entering applyTwice, followed by sequential call nodes leading to the output.](./assets/diagrams/functions-arrow-syntax-and-higher-order-calls-picture-1.svg)

## Connections

- **Interactive lesson:** [Functions, arrows, and callbacks on Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md)
- **Previous in unit:** [Strings, numbers, Math, and dates](./strings-numbers-math-and-dates.md)
- **Next in unit:** [Scope, closures, and recursion](./lexical-scope-closures-and-recursion.md)
- **Builds on:** [Bindings, primitives, and equality](../../javascript/values-functions-and-scope/bindings-primitives-and-strict-equality.md) — Distinguishing undefined from null when default parameter values apply
- **Comes back in:** [Scope, closures, and recursion](../../javascript/values-functions-and-scope/lexical-scope-closures-and-recursion.md) — Returning an inner function value from an outer function call
- **Comes back in:** [Transforming arrays with map and reduce](../../javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce.md) — Passing arrow callbacks into higher-order functions
- **Comes back in:** [Events, bubbling, and delegation](../../javascript/dom-and-browser-events/events-bubbling-and-delegation.md) — Passing a handler function reference to addEventListener
- **Comes back in:** [Middleware pipelines and validation](../../backend-development/http-and-rest-api-design/middleware-pipelines-and-validation.md) — Higher-order middleware functions wrap next() so cross-cutting guards run around route handlers.
- **Comes back in:** [Rules of Hooks and custom hooks](../../react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks.md) — Extracting reusable stateful behavior into cleanly parameterized custom hook functions
- **Comes back in:** [Typed functions, overloads, and callbacks](../../typescript/functions-generics-and-inference/typed-functions-overloads-and-callbacks.md) — Passing an arrow callback to a higher-order function and invoking it through a parameter.
