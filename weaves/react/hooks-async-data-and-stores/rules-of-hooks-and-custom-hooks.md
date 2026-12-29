---
id: dd09cebc-7ec8-50d0-bcf4-f15cbfa1dcff
slug: rules-of-hooks-and-custom-hooks
title: Rules of Hooks and custom hooks
summary: Internally, React stores a component's hooks in an ordered linked list attached to that component's
  fiber node, without storing hook names.
extractiveSummary: Internally, React stores a component's hooks in an ordered linked list attached to
  that component's fiber node, without storing hook names.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - hooks-async-data-and-stores
tags:
- computing
- distilled-summary
- hooks-async-data-and-stores
- quarry-school
- react
relationships:
  prerequisites: &id001
  - react/reducers-context-and-effects/useeffect-deps-and-cleanup
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/hooks-async-data-and-stores/async-fetching-and-cancellation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Rules of Hooks and custom hooks

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Hooks, async data, and stores on [Quarry School](https://quarry.school/courses/react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Internally, React stores a component's hooks in an ordered linked list attached to that component's fiber node, without storing hook names. On every re-render, React matches each `useState`, `useRef`, or `useEffect` call strictly by its call index: slot 0, slot 1, slot 2, and so on. That implementation detail drives the Rules of Hooks: call ordinary Hooks only at the top level (never inside `if`, loops, nested functions, or after an early `return`), and call hooks only from React function components or custom hooks (React's `use` API is the exception that may be called conditionally or in loops). When a dynamic list needs hook state per item, extract a child component per item and call the hook at that child's top level so each mounted child instance keeps a fixed hook sequence.

## Core Rule

Call ordinary Hooks unconditionally at the top level before any early `return` (React's `use` API may be called conditionally or in loops), name custom hooks with a leading `use`, and remember each caller of a custom hook receives its own local hook slots.

## Key Steps

1. Put conditions inside an effect (`useEffect(() => { if (!enabled) return; ... }, [enabled])`) instead of wrapping the `useEffect` call itself in an `if`, listing the guard condition and any other reactive values read by the callback in the dependency array.
2. Extract repeated stateful and effect logic into a `use*` function that takes plain parameters and returns the values or handlers callers need.
3. When two callers of a custom hook must share the same state value, choose the sharing scope by tree distance: lift state to a common parent and pass props for nearby siblings, use Context for low-frequency subtree data like theme or auth, or use an external store for high-frequency state shared across distant branches.

## Watch Out

Placing an early `if (!user) return <Login />;` between or above ordinary hook calls violates the Rules of Hooks and can crash with `Rendered more hooks than during the previous render` when the branch changes. Move every ordinary hook call above all early returns. Also avoid prefixing ordinary pure utility functions with `use` if they call no React hooks.

## Diagrams

![Four stage tiles showing React hook slot indices 0, 1, and 2 for State, Ref, and Effect, followed by the failure when an if-branch skips a hook and shifts all subsequent slots.](./assets/diagrams/rules-of-hooks-and-custom-hooks-picture-1.svg)

## Connections

- **Interactive lesson:** [Rules of Hooks and custom hooks on Quarry School](https://quarry.school/courses/react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks.md)
- **Next in unit:** [Async fetching and cancellation](./async-fetching-and-cancellation.md)
- **Builds on:** [useEffect deps and cleanup](../../react/reducers-context-and-effects/useeffect-deps-and-cleanup.md) — Placing conditional guards inside an effect callback instead of wrapping useEffect in an if
- **Builds on:** [Functions, arrows, and callbacks](../../javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md) — Extracting reusable stateful behavior into cleanly parameterized custom hook functions
