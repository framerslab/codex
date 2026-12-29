---
id: bf3b96fe-93fe-5756-be6b-90daab6ff309
slug: choose-a-list-or-dictionary-for-a-roster
title: Choose a list or dictionary for a roster
summary: A class has a seating order and a room for each student.
extractiveSummary: A class has a seating order and a room for each student.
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
  - programming-in-python/lists-and-dictionaries/count-repeated-labels
  - programming-in-python/lists-and-dictionaries/build-an-ordered-list
  - programming-in-python/lists-and-dictionaries/look-up-a-key
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Choose a list or dictionary for a roster

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Lists and dictionaries on [Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A class has a seating order and a room for each student. The seating order is about position: who sits first, second, third. The rooms are about lookup: which room is Cy's?

## Core Rule

Use a list when the order or position of values matters, and read it by index. Use a dictionary when values are looked up by a key such as a name, and read it by key. Keys of a dictionary are unique; values and list items may repeat.

## Key Steps

1. Write the questions the program must answer.
2. If a question asks by position, such as first or next, keep a list.
3. If a question asks by a name or code, keep a dictionary with that name as the key.
4. Check the keys: each key holds one value only.
5. Use both when the program needs both kinds of question.

## Watch Out

Using a name as a list index stops the program: `seats["Cy"]` raises a TypeError, because a list index is a whole number. Keep a dictionary for lookups by name.

Using one dictionary for values that share a key loses one of them: storing a second value with the same key replaces the first.

## Diagrams

![A table of three roster questions. Who sits second is answered by the list, read with seats\[1\]. Cy's room is answered by the dictionary, read with rooms with the key Cy. Who is first is answered by the list, read with seats\[0\]. The first two rows are marked.](./assets/diagrams/choose-a-list-or-dictionary-for-a-roster-picture-1.svg)

## Connections

- **Interactive lesson:** [Choose a list or dictionary for a roster on Quarry School](https://quarry.school/courses/programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/lists-and-dictionaries/choose-a-list-or-dictionary-for-a-roster.md)
- **Previous in unit:** [Count repeated labels](./count-repeated-labels.md)
- **Builds on:** [Build an ordered list](../../programming-in-python/lists-and-dictionaries/build-an-ordered-list.md) — Looking up a list member by position
- **Builds on:** [Look up a key](../../programming-in-python/lists-and-dictionaries/look-up-a-key.md) — Looking up a dictionary value by its unique key
