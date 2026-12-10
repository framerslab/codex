---
id: 9690a04b-7d07-5405-b592-1bb171eb60b1
slug: keep-clear-of-the-keywords
title: Keep clear of the keywords
summary: A printed form may already fill some of its boxes, and the rest are left for you.
extractiveSummary: A printed form may already fill some of its boxes, and the rest are left for you.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - readable-code
tags:
- computing
- distilled-summary
- programming-in-python
- quarry-school
- readable-code
relationships:
  prerequisites: &id001
  - programming-in-python/readable-code/choose-a-valid-name
  - programming-in-python/functions/trace-a-local-name
  - programming-in-python/decisions/ask-a-true-or-false-question
  - programming-in-python/organize-a-small-program/import-a-standard-module
  - programming-in-python/lists-and-dictionaries/build-an-ordered-list
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/readable-code/name-things-the-pep-8-way
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Keep clear of the keywords

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Readable code on [Quarry School](https://quarry.school/courses/programming-in-python/readable-code/keep-clear-of-the-keywords/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/keep-clear-of-the-keywords.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A printed form may already fill some of its boxes, and the rest are left for you.

## Core Rule

A keyword, such as `class` or `pass`, cannot be used as an ordinary name; `keyword.iskeyword(word)` reports whether a word is one, and the soft keywords `match`, `case`, `type` and `_` can still be names.

## Key Steps

1. When a name stops the file with a SyntaxError, check it against the keyword list.
2. Write `import keyword` to make the keyword module's names available as `keyword.` and a name, then test a word with `keyword.iskeyword("word")`.
3. Choose another name, such as `class_name` or `passed`, when the one you wanted is a keyword.

## Watch Out

`print` and `int` are not keywords, so Python lets you assign to them, but your name then hides the built-in function wherever your name is visible, because Python looks a name up in the current function, then among the names bound at the top level of the file, and only then among the built-in names.

`True`, `False` and `None` are keywords, with capitals: `true` is an ordinary name.

## Connections

- **Interactive lesson:** [Keep clear of the keywords on Quarry School](https://quarry.school/courses/programming-in-python/readable-code/keep-clear-of-the-keywords/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/readable-code/keep-clear-of-the-keywords.md)
- **Previous in unit:** [Choose a valid name](./choose-a-valid-name.md)
- **Next in unit:** [Name things the PEP 8 way](./name-things-the-pep-8-way.md)
- **Builds on:** [Choose a valid name](../../programming-in-python/readable-code/choose-a-valid-name.md) — The rules for a valid name, that capitals count, and the SyntaxError a bad name causes
- **Builds on:** [Trace a local name](../../programming-in-python/functions/trace-a-local-name.md) — Python looks a name up among local, then global, then built-in names
- **Builds on:** [Ask a true-or-false question](../../programming-in-python/decisions/ask-a-true-or-false-question.md) — True and False are the Boolean values
- **Builds on:** [Import a standard module](../../programming-in-python/organize-a-small-program/import-a-standard-module.md) — `import math` binds `math`, and you write a name from it with `math.` before it
- **Builds on:** [Build an ordered list](../../programming-in-python/lists-and-dictionaries/build-an-ordered-list.md) — `len(a)` gives the number of items in a list
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
