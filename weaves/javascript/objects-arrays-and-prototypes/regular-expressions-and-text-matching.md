---
id: b8c123d5-00c7-595a-a296-913610744f21
slug: regular-expressions-and-text-matching
title: Regular expressions and text matching
summary: A regular expression (`RegExp`) is a pattern that matches, extracts, or replaces structured substrings
  in text.
extractiveSummary: A regular expression (`RegExp`) is a pattern that matches, extracts, or replaces structured
  substrings in text.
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
  - javascript/objects-arrays-and-prototypes/maps-sets-and-json-serialization
  - javascript/values-functions-and-scope/strings-numbers-math-and-dates
  requires: *id001
  references: []
  seeAlso:
  - javascript/objects-arrays-and-prototypes/prototypes-this-and-classes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Regular expressions and text matching

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → Objects, arrays, and prototypes on [Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A regular expression (`RegExp`) is a pattern that matches, extracts, or replaces structured substrings in text. Using character classes (`\d`, `\w`), quantifiers (`+`, `*`, `{m,n}`), anchors (`^`, `$`), capture groups, and flags (`g`, `i`), JavaScript methods such as `test`, `match`, `matchAll`, and `replace` inspect, extract, and rewrite matching text.

## Core Rule

Anchor whole-string validations with `^` and `$`, escape literal dots or dashes when needed, and avoid reusing a `/g` regex across repeated `.test()` calls because `lastIndex` mutates between calls.

## Key Steps

1. Decide whether you are validating a full string (add `^...$`) or searching inside longer text (omit anchors).
2. Use `regex.test(str)` for a boolean check, `str.match(regex)` for a single capture extraction, and `str.matchAll(/.../g)` to iterate all matches with groups.
3. Use `str.replace(/.../g, replacement)` (or `replaceAll` for plain strings) to rewrite every occurrence.
4. Test both matching inputs and near-miss inputs (missing hyphen, extra trailing characters) to verify anchors.

## Watch Out

A regex with the `g` flag is stateful: `const re = /\d+/g; re.test("12"); re.test("12");` returns `true` then `false` because the first call leaves `re.lastIndex` at the end of `"12"` (index `2`), so the second call finds no match there. Omit `g` when calling `.test()`. Also watch unescaped `.` (which matches any character except newline, not a literal period).

## Diagrams

![State transition diagram starting at ^, consuming one or more case-insensitive ASCII letters in Letters, a hyphen to Dash, one or more digits in Digits, and accepting at $.](./assets/diagrams/regular-expressions-and-text-matching-picture-1.svg)

## Connections

- **Interactive lesson:** [Regular expressions and text matching on Quarry School](https://quarry.school/courses/javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/objects-arrays-and-prototypes/regular-expressions-and-text-matching.md)
- **Previous in unit:** [Maps, Sets, and JSON](./maps-sets-and-json-serialization.md)
- **Next in unit:** [Prototypes, this, and classes](./prototypes-this-and-classes.md)
- **Builds on:** [Strings, numbers, Math, and dates](../../javascript/values-functions-and-scope/strings-numbers-math-and-dates.md) — Working with immutable strings and string replacement methods
