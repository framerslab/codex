---
id: f7bd96c3-7e98-524c-b879-4e707a6f6816
slug: return-a-result
title: Return a result
summary: A shop has a price board on the wall and a clerk with a calculator.
extractiveSummary: A shop has a price board on the wall and a clerk with a calculator.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - functions
tags:
- computing
- distilled-summary
- functions
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/functions/pass-an-argument
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/functions/trace-a-local-name
  - programming-in-python/functions/compose-two-small-functions
  - programming-in-python/errors-and-tests/write-an-expected-result-check
  - programming-in-python/define-your-own-objects/give-a-class-a-method
  - programming-in-python/define-your-own-objects/override-a-method
  - programming-in-python/readable-code/name-things-the-pep-8-way
  - programming-in-python/readable-code/space-a-line-for-a-reader
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-02'
---

# Return a result

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Functions on [Quarry School](https://quarry.school/courses/programming-in-python/functions/return-a-result/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/return-a-result.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A shop has a price board on the wall and a clerk with a calculator. The board shows a number to anyone who looks. The clerk works out a number and hands it to you on a slip, and you can add it to your own sums.

## Core Rule

A `return` line works out its expression, ends the call and gives that value back to the calling line; a `return` with no expression gives back `None`. A call whose body runs to its end without reaching a `return` line gives back `None`, and that includes a body that prints its result.

## Key Steps

1. Decide what value the rest of the program needs from the function.
2. Write `return` followed by that value, or by the expression that works it out, at each point where the function's work is done. In the first worked example that is the last line of the body.
3. At the call, do something with the value: give it a name, print it or use it in an expression.
4. Trace a call by replacing it with the value it returns, then finishing the line the call was in.
5. If a function should only display something, leave `return` out and call it on a line of its own.

## Watch Out

Printing inside a function is not returning. A function whose body prints its result and has no `return` line gives back `None`. A line such as `total = show_double(5) + 1` then displays 10 and stops with a TypeError when Python tries to add `None` and 1. A TypeError is the error for an operation applied to a value of the wrong type. Use `return` when the calling line needs the value.

The opposite slip is to return a value and drop it. A line that holds only `total_price(4, 3)` runs the function, and in a file that is run it displays nothing. Python writes out the value of such a line only when the line is typed in the Shell and the value is not `None`.

## Connections

- **Interactive lesson:** [Return a result on Quarry School](https://quarry.school/courses/programming-in-python/functions/return-a-result/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/functions/return-a-result.md)
- **Previous in unit:** [Pass an argument](./pass-an-argument.md)
- **Next in unit:** [Trace a local name](./trace-a-local-name.md)
- **Builds on:** [Pass an argument](../../programming-in-python/functions/pass-an-argument.md) — Following a value from an argument into a function call
- **Comes back in:** [Compose two small functions](../../programming-in-python/functions/compose-two-small-functions.md) — Taking one function's returned value as another call's argument
- **Comes back in:** [Write an expected-result check](../../programming-in-python/errors-and-tests/write-an-expected-result-check.md) — Checking the value a function returns
- **Comes back in:** [Give a class a method](../../programming-in-python/define-your-own-objects/give-a-class-a-method.md) — Returning a value from a function to its caller
- **Comes back in:** [Override a method](../../programming-in-python/define-your-own-objects/override-a-method.md) — Using the value a call returns in an expression
- **Comes back in:** [Name things the PEP 8 way](../../programming-in-python/readable-code/name-things-the-pep-8-way.md) — A function returning a value to its caller
- **Comes back in:** [Space a line for a reader](../../programming-in-python/readable-code/space-a-line-for-a-reader.md) — A function returning a value to its caller
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
