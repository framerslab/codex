---
id: d1f8310b-bc3d-5f5b-b2e9-952cbdc9ee39
slug: unpack-a-pair
title: Unpack a pair
summary: A seed packet has a name and a count printed on it, and the two travel together.
extractiveSummary: A seed packet has a name and a count printed on it, and the two travel together.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - records-in-a-collection
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- records-in-a-collection
relationships:
  prerequisites: &id001 []
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/records-in-a-collection/read-a-list-of-records
  - programming-in-python/records-in-a-collection/keep-an-index-with-enumerate
  - programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-05'
---

# Unpack a pair

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Records in a collection on [Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/unpack-a-pair/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/unpack-a-pair.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A seed packet has a name and a count printed on it, and the two travel together.

## Core Rule

A tuple is values separated by commas, shown in parentheses; its items cannot be assigned. Unpacking, `a, b = pair`, needs as many names on the left as the tuple has items.

## Key Steps

1. Write the values with commas between them, in parentheses, to make the tuple; a tuple of one item needs a comma after it, as in `("kale",)`.
2. Write the tuple on the right of `=` and, on the left, as many names as it has items, separated by commas.
3. Read each name as the item in the same place: the first name gets item 0.

## Watch Out

Parentheses alone do not make a one-item tuple: `("kale")` is the string alone, and `("kale",)`, with a comma, is a tuple of one item.

Unpacking needs the counts to match: two names for a tuple of three items raise a ValueError.

## Connections

- **Interactive lesson:** [Unpack a pair on Quarry School](https://quarry.school/courses/programming-in-python/records-in-a-collection/unpack-a-pair/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/records-in-a-collection/unpack-a-pair.md)
- **Next in unit:** [Read a list of records](./read-a-list-of-records.md)
- **Comes back in:** [Read a list of records](../../programming-in-python/records-in-a-collection/read-a-list-of-records.md) — Unpacking a tuple into one name per item
- **Comes back in:** [Keep an index with enumerate](../../programming-in-python/records-in-a-collection/keep-an-index-with-enumerate.md) — Unpacking a pair into two names
- **Comes back in:** [Trace a change to a shared list](../../programming-in-python/records-in-a-collection/trace-a-change-to-a-shared-list.md) — A tuple cannot be changed after it is made
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
