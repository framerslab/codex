---
id: 162b00ae-746f-579e-923c-d9e5b90ae494
slug: typed-async-promises-and-error-results
title: Typed async, Promises, and error results
summary: Every `async` function returns a `Promise<T>`, where `T` is the resolved value type.
extractiveSummary: Every `async` function returns a `Promise<T>`, where `T` is the resolved value type.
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
  - typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions
  - javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests
  requires: *id001
  references:
  - javascript
  seeAlso:
  - typescript/real-world-patterns-and-migration/classes-interfaces-and-variance
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Typed async, Promises, and error results

> **Distilled Summary** — Part of [TypeScript Programming](https://quarry.school/courses/typescript/) → Real-world patterns and migration on [Quarry School](https://quarry.school/courses/typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every `async` function returns a `Promise<T>`, where `T` is the resolved value type. To derive the unwrapped value type that `await` yields (even through nested promises or helper signatures), use the built-in utility type `Awaited<T>`, such as `type PortOutcome = Awaited<ReturnType<typeof loadPort>>`, instead of duplicating the inner type by hand.

## Core Rule

Use `Awaited<T>` to extract resolved promise types, narrow `catch (err)` from `unknown` with `err instanceof Error`, and return `Promise<Result<T, E>>` for expected failure cases that callers must handle explicitly.

## Key Steps

1. Annotate public async functions with an explicit `Promise<...>` return type so returning `undefined` or an incompatible shape fails at the function boundary.
2. Derive unwrapped types with `Awaited<ReturnType<typeof fn>>` instead of re-declaring resolved shapes.
3. Define `type Result<T, E> = { ok: true; value: T } | { ok: false; error: E }` for operations with expected domain errors, and branch with `if (result.ok)`.
4. Inside `catch (err)`, narrow `err` with `err instanceof Error` before reading `err.name` or `err.message`, return `{ ok: false, error }` for expected boundary errors, and rethrow unexpected errors with `throw err`.

## Watch Out

Annotating `catch (err: Error)` is a compile error in TypeScript because any value (including a string or `null`) can be thrown at runtime; only `any` or `unknown` is allowed on a catch clause. Likewise, forgetting that `Promise<T>` does not encode thrown error types can mislead callers into omitting error handling unless expected failures are returned as a `Result<T, E>` union.

## Diagrams

![Flowchart showing async function returning Promise of Result unwrapped by await at runtime (described by Awaited<Promise<Result<T, E>>>) into ok true (value: T) and ok false (error: E) branches, alongside a dashed unexpected-throw path entering catch (err: unknown) and narrowing with instanceof Error.](./assets/diagrams/typed-async-promises-and-error-results-picture-1.svg)

## Connections

- **Interactive lesson:** [Typed async, Promises, and error results on Quarry School](https://quarry.school/courses/typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/typescript/real-world-patterns-and-migration/typed-async-promises-and-error-results.md)
- **Next in unit:** [Classes, interfaces, and variance](./classes-interfaces-and-variance.md)
- **Builds on:** [Type narrowing and discriminated unions](../../typescript/type-system-foundations-and-narrowing/type-narrowing-and-discriminated-unions.md) — Modeling typed Result outcomes with discriminated unions for async workflows
- **Builds on:** [Async, await, and parallel work](../../javascript/asynchronous-javascript-and-modules/async-await-and-parallel-requests.md) — Awaiting `fetchRawPort` inside `try`/`catch` and collecting three independent `loadPort` results in input order with `Promise.all`.
