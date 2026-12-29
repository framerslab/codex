---
id: 678ae31b-220d-577a-851b-69a47ec19def
slug: look-up-a-key
title: Look up a key
summary: 'A phone book is not read by position: you look up a name and read the number beside it.'
extractiveSummary: 'A phone book is not read by position: you look up a name and read the number beside
  it.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - lists-and-dictionaries
tags:
- computing
- distilled-summary
- lists-and-dictionaries
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/lists-and-dictionaries/update-an-item-by-index
  requires: *id001
  references: []
  seeAlso:
  - programming-in-python/lists-and-dictionaries/count-repeated-labels
  - programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster
  - data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Look up a key

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Lists and dictionaries on [Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/look-up-a-key/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/look-up-a-key.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A phone book is not read by position: you look up a name and read the number beside it.

## Core Rule

A dictionary holds key: value pairs with unique keys. `d[k]` gives the value stored with key `k`, and a missing key raises a KeyError. `d[k] = v` adds the pair, or replaces the value when `k` is already a key. `k in d` is `True` when `k` is a key.

## Key Steps

1. Write each key with its value, in pairs, as the dictionary is built.
2. For `d[k] = v`, replace the value if `k` is already a key; otherwise add the new pair at the end, since the keys keep the order they were added in.
3. For `d[k]`, find the key and read its value; if the key is missing, the program stops with a KeyError.
4. For `k in d`, answer `True` when `k` is one of the keys, and `False` otherwise.

## Watch Out

Reading a key that was never stored stops the program with a KeyError. When a key may be missing, test it with `in` first.

A dictionary is not read by position. `phone[0]` looks for the key 0, not the first pair, and here it stops with a KeyError because 0 is not one of its keys.

## Diagrams

![A table of the dictionary phone after the worked example runs. The key Ada holds 4100, the key Ben 4139 and the key Cy 4127. The row for Ada is marked, since its value was replaced.](./assets/diagrams/look-up-a-key-picture-1.svg)

## Connections

- **Interactive lesson:** [Look up a key on Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/look-up-a-key/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/look-up-a-key.md)
- **Previous in unit:** [Update an item by index](./update-an-item-by-index.md)
- **Next in unit:** [Count repeated labels](./count-repeated-labels.md)
- **Comes back in:** [Count repeated labels](../../programming-in-python/lists-and-dictionaries/count-repeated-labels.md) — Using a dictionary entry for each label and updating its value
- **Comes back in:** [Choose a list or dictionary for a roster](../../programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster.md) — Looking up a dictionary value by its unique key
- **Comes back in:** [Hash tables, collisions and load factor](../../data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor.md) — Explains the hash bucket and collision machinery behind Python's dict key lookups.
