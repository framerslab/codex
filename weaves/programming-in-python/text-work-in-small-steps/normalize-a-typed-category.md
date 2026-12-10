---
id: 2a713650-cbd8-5bc8-b936-4c5bfac305a3
slug: normalize-a-typed-category
title: Normalize a typed category
summary: A mail room files letters for "KALE", "Kale" and " kale" in the same box.
extractiveSummary: A mail room files letters for "KALE", "Kale" and " kale" in the same box.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - text-work-in-small-steps
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- text-work-in-small-steps
relationships:
  prerequisites: &id001
  - programming-in-python/text-work-in-small-steps/search-and-replace-a-fragment
  - programming-in-python/text-work-in-small-steps/strip-surrounding-spaces
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-03'
---

# Normalize a typed category

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Text work in small steps on [Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/normalize-a-typed-category/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/normalize-a-typed-category.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A mail room files letters for "KALE", "Kale" and " kale" in the same box.

## Core Rule

Before comparing typed text, normalize each side the same way, such as with `s.strip().lower()`; `==` on strings is True only when both have the same characters in the same order, case and spaces included.

## Key Steps

1. Pick one normal form, such as trimmed and in lower case.
2. Apply it once as the text is read: `category = input().strip().lower()`.
3. Write the values you compare against in that same form, such as `"kale"`.
4. Compare with `==`.

## Watch Out

Normalizing only one side fails whenever the other side is not already in that form: `' Kale'.strip().lower() == 'Kale'` is False, because the right side keeps its capital.

Neither method touches the spaces between words: `'red kale'` and `'red kale'` stay different after strip and lower.

## Connections

- **Interactive lesson:** [Normalize a typed category on Quarry School](https://quarry.school/courses/programming-in-python/text-work-in-small-steps/normalize-a-typed-category/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/text-work-in-small-steps/normalize-a-typed-category.md)
- **Previous in unit:** [Search and replace a fragment](./search-and-replace-a-fragment.md)
- **Builds on:** [Strip surrounding spaces](../../programming-in-python/text-work-in-small-steps/strip-surrounding-spaces.md) — Stripping the spaces at both ends of typed text
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
