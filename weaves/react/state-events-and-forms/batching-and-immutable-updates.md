---
id: cfb4876b-f98e-5efa-8ac8-220a2bab8e60
slug: batching-and-immutable-updates
title: Batching and immutable updates
summary: React automatically batches multiple `setState` calls made inside the same event handler, timeout,
  or Promise callback, processing all queued updates together in a single re-render instead of running
  a separate render...
extractiveSummary: React automatically batches multiple `setState` calls made inside the same event handler,
  timeout, or Promise callback, processing all queued updates together in a single re-render instead of
  running a separate render...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - state-events-and-forms
tags:
- computing
- distilled-summary
- quarry-school
- react
- state-events-and-forms
relationships:
  prerequisites: &id001
  - react/state-events-and-forms/events-and-usestate-snapshots
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/state-events-and-forms/controlled-and-uncontrolled-forms
  - react/reducers-context-and-effects/complex-state-with-usereducer
  - react/reducers-context-and-effects/useeffect-deps-and-cleanup
  - react/routing-performance-and-tooling/profiling-memoization-and-tests
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Batching and immutable updates

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → State, events, and forms on [Quarry School](https://quarry.school/courses/react/state-events-and-forms/batching-and-immutable-updates/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/batching-and-immutable-updates.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

React automatically batches multiple `setState` calls made inside the same event handler, timeout, or Promise callback, processing all queued updates together in a single re-render instead of running a separate render after each call. Because state is a snapshot within a handler, when `count` starts at `0`, calling `setCount(count + 1)` three times in a row queues `0 + 1` three times and lands on `1`, not `3`. When a next state depends on the previous queued state, pass a pure updater function (`setCount((n) => n + 1)`). React processes queued items in order during the next render: an updater function receives the latest queued value, whereas a direct replacement value overrides whatever preceded it in the queue.

## Core Rule

Use functional updaters (`setState((prev) => ...)`) whenever updating from prior state, and never mutate objects or arrays stored in React state in place; return a new object or array when its contents change, and reuse the existing reference when the update changes nothing.

## Key Steps

1. Queue consecutive increments or toggles with updater callbacks (`setCount((n) => n + 1)`), keeping every updater pure with no side effects.
2. Update object fields with spread (`setDraft((d) => ({ ...d, title }))`), spreading nested sub-objects along the edited path too.
3. Add to an array with `[...list, nextItem]`, remove with `list.filter((x) => x.id !== id)`, and edit one item with `list.map((x) => (x.id === id ? { ...x, done: !x.done } : x))`.
4. Clone before sorting or reversing (`[...list].sort(compare)`) because `.sort()` and `.reverse()` mutate the receiver array in place.

## Watch Out

Shallow spread `{ ...state }` shares references to nested objects. Writing `const copy = { ...user }; copy.address.city = "Austin"; setUser(copy);` still mutates `user.address` in place. Spread every nested layer you modify: `{ ...user, address: { ...user.address, city: "Austin" } }`. Similarly, avoid `.push()`, `.splice()`, `.sort()`, and `.reverse()` directly on state arrays.

## Diagrams

![Flowchart from Prev Object along two branches into setState and Object.is same?: Spread copy produces New Ref (Object.is No -> Schedule Render), while Mutate in place keeps Same Ref (Object.is Yes -> Skip Render).](./assets/diagrams/batching-and-immutable-updates-picture-1.svg)

## Connections

- **Interactive lesson:** [Batching and immutable updates on Quarry School](https://quarry.school/courses/react/state-events-and-forms/batching-and-immutable-updates/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/batching-and-immutable-updates.md)
- **Previous in unit:** [Events and useState snapshots](./events-and-usestate-snapshots.md)
- **Next in unit:** [Controlled and uncontrolled forms](./controlled-and-uncontrolled-forms.md)
- **Builds on:** [Events and useState snapshots](../../react/state-events-and-forms/events-and-usestate-snapshots.md) — Using functional updaters to step beyond a single render's fixed state snapshot
- **Builds on:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Spreading objects immutably so reference identity changes under Object.is
- **Comes back in:** [Complex state with useReducer](../../react/reducers-context-and-effects/complex-state-with-usereducer.md) — Writing pure immutable state transitions that satisfy Object.is change detection
- **Comes back in:** [useEffect deps and cleanup](../../react/reducers-context-and-effects/useeffect-deps-and-cleanup.md) — Using functional state updaters inside timers to keep dependency arrays honest
- **Comes back in:** [Profiling, memoizing, and tests](../../react/routing-performance-and-tooling/profiling-memoization-and-tests.md) — Relying on Object.is reference equality to skip child renders in React.memo
