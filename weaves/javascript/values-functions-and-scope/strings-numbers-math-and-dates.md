---
id: 7d158502-c69d-53de-bdc0-30d8b1ae1b7b
slug: strings-numbers-math-and-dates
title: Strings, numbers, Math, and dates
summary: JavaScript strings are immutable UTF-16 text sequences formatted with template literals, while
  numbers use IEEE 754 double-precision floating-point arithmetic alongside `Math` helpers for rounding
  and clamping.
extractiveSummary: JavaScript strings are immutable UTF-16 text sequences formatted with template literals,
  while numbers use IEEE 754 double-precision floating-point arithmetic alongside `Math` helpers for rounding
  and clamping.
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
  - javascript/values-functions-and-scope/control-flow-and-iteration
  - javascript/values-functions-and-scope/bindings-primitives-and-strict-equality
  requires: *id001
  references: []
  seeAlso:
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  - javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Strings, numbers, Math, and dates

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Values, functions, and scope on [Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/strings-numbers-math-and-dates/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/strings-numbers-math-and-dates.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

JavaScript strings are immutable UTF-16 text sequences formatted with template literals, while numbers use IEEE 754 double-precision floating-point arithmetic alongside `Math` helpers for rounding and clamping. `Date` timestamps represent milliseconds since the Unix epoch, and `Intl` formatters turn numbers and dates into locale-aware strings.

## Core Rule

Capture the return value of string methods (by assigning the result or chaining into the next call), avoid exact `===` checks on raw floating-point sums, parse timestamps with an explicit offset such as `Z` for UTC, and format dates with `toISOString()` or `Intl.DateTimeFormat`.

## Key Steps

1. Clean text by chaining immutable methods (such as `raw.trim().toUpperCase()` for uppercase codes, or `.toLowerCase()` when lowercase is needed) and assigning the returned string.
2. Build formatted messages with template literals (`` `${label}: $${dollars}` ``) instead of nested `+` concatenation.
3. Compute decimal money in whole cents or round with `Math.round(amount * 100)`, then divide by `100` before calling `.toFixed(2)` for dollar display.
4. Parse dates using ISO-8601 strings with explicit timezone offsets (such as `2026-06-15T00:00:00Z`) and format output with `toISOString()` or `Intl.DateTimeFormat`.

## Watch Out

Two frequent bugs: calling `raw.trim()` without storing its result (strings never mutate in place), and passing a 1-based month to `new Date(2026, 6, 15)` or `Date.UTC(2026, 6, 15)` (month arguments in both the `Date` constructor and `Date.UTC` are 0-based from `0` for January through `11` for December, so `6` is July, not June). Also remember `Number.toFixed(2)` returns a string, not a number.

## Diagrams

![Grouped bar chart pairing each Math rounding method across a positive and a negative decimal input.](./assets/diagrams/strings-numbers-math-and-dates-picture-1.svg)

## Connections

- **Interactive lesson:** [Strings, numbers, Math, and dates on Quarry School](https://quarry.school/courses/javascript/values-functions-and-scope/strings-numbers-math-and-dates/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/values-functions-and-scope/strings-numbers-math-and-dates.md)
- **Previous in unit:** [Control flow and loops](./control-flow-and-iteration.md)
- **Next in unit:** [Functions, arrows, and callbacks](./functions-arrow-syntax-and-higher-order-calls.md)
- **Builds on:** [Bindings, primitives, and equality](../../javascript/values-functions-and-scope/bindings-primitives-and-strict-equality.md) — Recognizing immutable primitive strings and IEEE 754 number comparisons
- **Comes back in:** [Regular expressions and text matching](../../javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching.md) — Working with immutable strings and string replacement methods
