---
id: 65293466-b886-5176-9c1c-6a521412f9d1
slug: classes-interfaces-and-variance
title: Classes, interfaces, and variance
summary: TypeScript classes pair runtime JavaScript constructors and prototypes with compile-time contracts.
extractiveSummary: TypeScript classes pair runtime JavaScript constructors and prototypes with compile-time
  contracts.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - typescript
  - real-world-patterns-and-migration
tags:
- computing
- distilled-summary
- quarry-school
- real-world-patterns-and-migration
- typescript
relationships:
  prerequisites: &id001
  - typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results
  - typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations
  - javascript/objects-arrays-and-prototypes/prototypes-this-and-classes
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/real-world-patterns-and-migration/migrating-javascript-codebases-incrementally
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Classes, interfaces, and variance

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Real-world patterns and migration on [Quarry School](https://quarry.school/courses/typescript/real-world-patterns-and-migration/classes-interfaces-and-variance/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/real-world-patterns-and-migration/classes-interfaces-and-variance.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

TypeScript classes pair runtime JavaScript constructors and prototypes with compile-time contracts. The `implements` clause verifies that a class matches one or more interfaces without altering parameter inference on its methods, while access modifiers (`public`, `protected`, `private`, `readonly`) and parameter properties (`constructor(public readonly name: string) {}`) enforce encapsulation at compile time. For runtime-enforced privacy that cannot be read by plain JavaScript callers, use ECMAScript `#private` fields.

## Core Rule

Use `implements` to check class contracts, use `#private` when runtime privacy is needed, use function-property syntax (`fn: (x: T) => R`) for contravariant callback parameter checking when `strictFunctionTypes` is enabled, and annotate generic interfaces with `out T` or `in T` when you want variance verified explicitly.

## Key Steps

1. Use parameter properties (`constructor(public readonly name: string) {}`) to declare and initialize simple class fields in one step while marking them `readonly`.
2. Explicitly annotate method parameters on a class that `implements` an interface because `implements` checks compatibility without contextually typing parameters.
3. Use `out T` on read-only generic producers and `in T` on write-only generic consumers (with function-property syntax `accept: (v: T) => ...` under `strictFunctionTypes`) so the compiler checks variance.
4. Keep custom mutable containers invariant with `in out T` (or expose a `readonly` view such as `readonly Animal[]` when callers only need to read) so callers cannot write a supertype through a mutable alias into a subtype collection.

## Watch Out

Expecting `class Checker implements Validator { check(x) { ... } }` to infer `x` from `Validator` fails under `noImplicitAny`: an `implements` clause only checks that the class matches the interface and does not type unannotated method parameters. Also note that TypeScript `private` is erased at runtime (only `#field` enforces privacy at runtime), and method shorthand (`accept(v: T): void`) disables contravariant checking even under `strictFunctionTypes`.

## Diagrams

![Flowchart branching from Dog extends Animal into covariant output assignability (Producer Dog to Producer Animal), contravariant input assignability (Consumer Animal to Consumer Dog), and invariant incompatibility for mutable Box.](./assets/diagrams/classes-interfaces-and-variance-picture-1.svg)

## Connections

- **Interactive lesson:** [Classes, interfaces, and variance on Quarry School](https://quarry.school/courses/typescript/real-world-patterns-and-migration/classes-interfaces-and-variance/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/real-world-patterns-and-migration/classes-interfaces-and-variance.md)
- **Previous in unit:** [Typed async, Promises, and error results](./typed-async-promises-and-error-results.md)
- **Next in unit:** [Migrating JavaScript codebases incrementally](./migrating-javascript-codebases-incrementally.md)
- **Builds on:** [Structural typing and type annotations](../../typescript/type-system-foundations-and-narrowing/structural-typing-and-type-annotations.md) — Checking class instances and implements contracts structurally
- **Builds on:** [Prototypes, this, and classes](../../javascript/objects-arrays-and-prototypes/prototypes-this-and-classes.md) — Defining `Dog` as a subclass of `Animal` with `extends` and calling `super(name)` to initialize the inherited `name` property.
