---
id: fcd1cd3b-60b8-5bb8-bb83-552606e53378
slug: prototypes-this-and-classes
title: Prototypes, this, and classes
summary: 'JavaScript shares methods between objects through prototype delegation: when a property is not
  found directly on an object, the engine walks its prototype chain until it finds the property or reaches
  `null`.'
extractiveSummary: 'JavaScript shares methods between objects through prototype delegation: when a property
  is not found directly on an object, the engine walks its prototype chain until it finds the property
  or reaches `null`.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - objects-arrays-and-prototypes
tags:
- computing
- distilled-summary
- javascript
- objects-arrays-and-prototypes
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  - javascript/values-functions-and-scope/lexical-scope-closures-and-recursion
  requires: *id001
  references: []
  seeAlso:
  - javascript/objects-arrays-and-prototypes/error-handling-and-debugging
  - typescript/real-world-patterns-and-migration/classes-interfaces-and-variance
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Prototypes, this, and classes

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Objects, arrays, and prototypes on [Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/prototypes-this-and-classes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/prototypes-this-and-classes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

JavaScript shares methods between objects through prototype delegation: when a property is not found directly on an object, the engine walks its prototype chain until it finds the property or reaches `null`. ES `class` syntax declares constructors and shared prototype methods, while `this` binds by how a function is called.

## Core Rule

For a regular function, look at the call site to determine `this` (or fix it with `.bind(obj)` / an arrow wrapper); for an arrow function, read `this` from the surrounding lexical scope.

## Key Steps

1. Store per-instance data on `this` inside `constructor(...)` and put shared behavior in class methods on the prototype.
2. Inspect an object's prototype link with `Object.getPrototypeOf(obj)` and check own properties with `Object.hasOwn(obj, key)`.
3. When passing a method as a callback, preserve its receiver using `.bind(instance)` or an arrow wrapper `() => instance.method()`.
4. In a subclass constructor (`extends`), call `super(...)` before reading or writing `this`.

## Watch Out

Passing `button.addEventListener("click", counter.step)` detaches `step` from `counter`, so `this` is not `counter` when clicked. Also avoid using an arrow function as an object literal method when `this` must refer to the object itself, because arrows inherit the outer `this`.

## Diagrams

![Horizontal chain showing instance c with its own value property delegating to Counter.prototype with step, then Object.prototype, then null.](./assets/diagrams/prototypes-this-and-classes-picture-1.svg)

## Connections

- **Interactive lesson:** [Prototypes, this, and classes on Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/prototypes-this-and-classes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/prototypes-this-and-classes.md)
- **Previous in unit:** [Regular expressions and text matching](./regular-expressions-and-text-matching.md)
- **Next in unit:** [Error handling and debugging](./error-handling-and-debugging.md)
- **Builds on:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Distinguishing own properties on an object instance from delegated properties
- **Builds on:** [Scope, closures, and recursion](../../javascript/values-functions-and-scope/lexical-scope-closures-and-recursion.md) — Inheriting bindings from the surrounding lexical scope in arrow functions
- **Comes back in:** [Classes, interfaces, and variance](../../typescript/real-world-patterns-and-migration/classes-interfaces-and-variance.md) — Defining `Dog` as a subclass of `Animal` with `extends` and calling `super(name)` to initialize the inherited `name` property.
