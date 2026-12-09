---
id: 0e094028-01ce-5eeb-8f3f-541dec19bd4f
slug: give-a-class-a-method
title: Give a class a method
summary: 'A packet''s instructions belong to the packet: "add more" means add to this packet.'
extractiveSummary: 'A packet''s instructions belong to the packet: "add more" means add to this packet.'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - programming-in-python
  - define-your-own-objects
tags:
- computing
- define-your-own-objects
- distilled-summary
- programming-in-python
- quarry-school
relationships:
  prerequisites: &id001
  - programming-in-python/define-your-own-objects/make-an-object-from-a-class
  - programming-in-python/functions/return-a-result
  - programming-in-python/functions/pass-an-argument
  - programming-in-python/repeated-work/keep-a-running-total
  - programming-in-python/functions/trace-a-local-name
  requires: *id001
  references:
  - computer-science-foundations
  seeAlso:
  - programming-in-python/define-your-own-objects/keep-each-objects-own-values
  - programming-in-python/define-your-own-objects/build-a-class-on-another
  - programming-in-python/define-your-own-objects/override-a-method
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-07'
---

# Give a class a method

> **Distilled Summary** — Part of [Programming in Python](https://quarry.school/courses/programming-in-python/) → Define your own objects on [Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/give-a-class-a-method/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/give-a-class-a-method.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A packet's instructions belong to the packet: "add more" means add to this packet.

## Core Rule

`obj.method(a, b)` calls `Class.method(obj, a, b)`: the first parameter, `self`, receives the object.

## Key Steps

1. Indent a `def` under the class with `self` as its first parameter, then the method's own parameters.
2. Inside the method, reach the object's values through `self`, as in `self.packets`.
3. Call the method through an object and write only the arguments after `self`, as in `kale.add(2)`.

## Watch Out

A method defined without `self`, such as `def add(n):`, still receives the object first, so `kale.add(2)` passes two arguments to one parameter and raises a TypeError.

Inside a method, `packets` alone is not the object's count; write `self.packets`. Python has no shorthand for an object's attributes inside its methods.

## Connections

- **Interactive lesson:** [Give a class a method on Quarry School](https://quarry.school/courses/programming-in-python/define-your-own-objects/give-a-class-a-method/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/programming-in-python/define-your-own-objects/give-a-class-a-method.md)
- **Previous in unit:** [Make an object from a class](./make-an-object-from-a-class.md)
- **Next in unit:** [Keep each object's own values](./keep-each-objects-own-values.md)
- **Builds on:** [Make an object from a class](../../programming-in-python/define-your-own-objects/make-an-object-from-a-class.md) — An object made from a class, with attributes stored on it
- **Builds on:** [Return a result](../../programming-in-python/functions/return-a-result.md) — Returning a value from a function to its caller
- **Builds on:** [Pass an argument](../../programming-in-python/functions/pass-an-argument.md) — Tying the arguments of a call to the parameters in order
- **Builds on:** [Keep a running total](../../programming-in-python/repeated-work/keep-a-running-total.md) — The short form `+=` adds to a value and keeps the result: `count += 1` adds 1 to `count`, much like `count = count + 1`
- **Builds on:** [Trace a local name](../../programming-in-python/functions/trace-a-local-name.md) — A name used in a function's body is local when the body assigns it, and is otherwise looked up among the global names
- **Comes back in:** [Keep each object's own values](../../programming-in-python/define-your-own-objects/keep-each-objects-own-values.md) — Calling a method through an object, which becomes `self` inside it
- **Comes back in:** [Build a class on another](../../programming-in-python/define-your-own-objects/build-a-class-on-another.md) — Calling a method through an object, which becomes `self` inside it
- **Comes back in:** [Override a method](../../programming-in-python/define-your-own-objects/override-a-method.md) — Calling a method through its class with the object passed as the first argument
- **Take alongside:** [Computer Science Foundations](../../computer-science-foundations/weave.yaml) — Both courses work with numbers and text: the foundations course works out on paper how bits stand for them, and the Python course uses them in code.
