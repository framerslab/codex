---
id: 7b2ca885-02cc-56f5-8373-a46a9a1ec1fa
slug: useeffect-deps-and-cleanup
title: useEffect deps and cleanup
summary: 'Effects exist for one specific job: synchronizing a React component with an external system
  outside React''s control, such as a WebSocket connection, a `window` resize listener, a timer, a third-party
  map widget, or an...'
extractiveSummary: 'Effects exist for one specific job: synchronizing a React component with an external
  system outside React''s control, such as a WebSocket connection, a `window` resize listener, a timer,
  a third-party map widget, or an...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - reducers-context-and-effects
tags:
- computing
- distilled-summary
- quarry-school
- react
- reducers-context-and-effects
relationships:
  prerequisites: &id001
  - react/reducers-context-and-effects/refs-and-dom-escape-hatches
  - react/state-events-and-forms/lifting-state-and-derived-values
  - react/state-events-and-forms/batching-and-immutable-updates
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks
  - react/hooks-async-data-and-stores/async-fetching-and-cancellation
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# useEffect deps and cleanup

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Reducers, context, and effects on [Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/useeffect-deps-and-cleanup/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/useeffect-deps-and-cleanup.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Effects exist for one specific job: synchronizing a React component with an external system outside React's control, such as a WebSocket connection, a `window` resize listener, a timer, a third-party map widget, or an API subscription. `useEffect(setup, dependencies)` runs its `setup` callback after React commits the DOM to the browser rather than during the render calculation itself.

## Core Rule

Before writing `useEffect`, apply a two-step check: if no external system outside React is involved, compute derived values in render or run the action in an event handler instead; when synchronizing with an external system, list every reactive value read by either setup or cleanup in the dependency array (stable React-returned `setState` setters and `dispatch` functions may be omitted) and return cleanup whenever setup opens a resource or ongoing work that must stop on dependency change or unmount.

## Key Steps

1. Use a functional updater (`setSeconds((s) => s + 1)`) inside an interval or listener effect whenever the callback needs the previous state value, so the effect reads React's pending queue without re-subscribing on every tick.
2. Pair every `addEventListener`, `setInterval`, or `.connect()` call with its inverse (`removeEventListener`, `clearInterval`, `.disconnect()`) inside `return () => { ... }`.
3. Move static objects outside the component or construct helper functions inside the effect body so their references do not change on every render and re-trigger the effect.
4. Verify cleanup symmetry under development `<StrictMode>`, confirming that the extra initial setup, cleanup, and setup cycle leaves only one active subscription or listener.

## Watch Out

Two classic `useEffect` bugs: calling `setCount(count + 1)` inside an effect with no dependency array (or with `[count]`) triggers an infinite render loop; and using `useEffect` to sync derived data (`useEffect(() => setFullName(first + " " + last), [first, last])`) triggers an extra post-commit render on every keystroke instead of writing `` const fullName = `${first} ${last}` `` during render.

## Diagrams

![Flowchart from Mount Commit to Setup Effect, branching either directly on Unmount to Final Cleanup, or on Deps change to Prev Cleanup and Re-run Setup, which loops back to Prev Cleanup on subsequent Deps changes and moves to Final Cleanup on Unmount.](./assets/diagrams/useeffect-deps-and-cleanup-picture-1.svg)

## Connections

- **Interactive lesson:** [useEffect deps and cleanup on Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/useeffect-deps-and-cleanup/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/useeffect-deps-and-cleanup.md)
- **Previous in unit:** [Refs and DOM escape hatches](./refs-and-dom-escape-hatches.md)
- **Builds on:** [Lifting state and derived values](../../react/state-events-and-forms/lifting-state-and-derived-values.md) — Computing derived values during render instead of synchronizing them via useEffect
- **Builds on:** [Batching and immutable updates](../../react/state-events-and-forms/batching-and-immutable-updates.md) — Using functional state updaters inside timers to keep dependency arrays honest
- **Comes back in:** [Rules of Hooks and custom hooks](../../react/hooks-async-data-and-stores/rules-of-hooks-and-custom-hooks.md) — Placing conditional guards inside an effect callback instead of wrapping useEffect in an if
- **Comes back in:** [Async fetching and cancellation](../../react/hooks-async-data-and-stores/async-fetching-and-cancellation.md) — Returning a cleanup callback from useEffect to cancel superseded work
