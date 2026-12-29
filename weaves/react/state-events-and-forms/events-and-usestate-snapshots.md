---
id: b96edc85-64ef-536a-93c5-b5c5d6074f95
slug: events-and-usestate-snapshots
title: Events and useState snapshots
summary: Components respond to user actions by passing function references to camelCase event props such
  as `onClick`, `onChange`, and `onSubmit`.
extractiveSummary: Components respond to user actions by passing function references to camelCase event
  props such as `onClick`, `onChange`, and `onSubmit`.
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
  - react/components-jsx-and-rendering/components-props-and-purity
  - javascript/dom-and-browser-events/events-bubbling-and-delegation
  - javascript/values-functions-and-scope/lexical-scope-closures-and-recursion
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/state-events-and-forms/batching-and-immutable-updates
  - react/state-events-and-forms/controlled-and-uncontrolled-forms
  - react/reducers-context-and-effects/complex-state-with-usereducer
  - react/reducers-context-and-effects/refs-and-dom-escape-hatches
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Events and useState snapshots

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → State, events, and forms on [Quarry School](https://quarry.school/courses/react/state-events-and-forms/events-and-usestate-snapshots/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/events-and-usestate-snapshots.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Components respond to user actions by passing function references to camelCase event props such as `onClick`, `onChange`, and `onSubmit`. React delegates listeners at the root and delivers a normalized synthetic event object that bubbles up the component tree like native DOM events, so `event.stopPropagation()` halts parent handlers and `event.preventDefault()` cancels default browser actions such as form reloads.

## Core Rule

Pass a function reference (`onClick={handleSave}` or `onClick={() => select(id)}`), never invoke it during render (`onClick={handleSave()}`), and treat every `useState` variable as a fixed snapshot for that render.

## Key Steps

1. Declare component event handlers with descriptive `handle*` names and prop callbacks with `on*` names (`onSelect`).
2. Pass the handler function itself (`onClick={handleClick}`), and wrap it in an arrow function when you need to supply extra arguments or run inline event logic such as `e.stopPropagation()` before calling the handler.
3. Store values that change over time and affect rendered output in `useState`, passing an initial value or a lazy initializer function `useState(() => readInitial())` when setup is expensive so React invokes it once on mount.
4. Read the next value from a local constant (`const next = count + 1; setCount(next);`) if you need to log or pass the updated value inside the same event handler.

## Watch Out

Writing `onClick={handleDelete(item.id)}` calls `handleDelete` immediately during render instead of waiting for a click; if that unconditional call invokes a state setter (such as `onClick={setOpen(true)}`), every render schedules another render and triggers an infinite re-render loop. Wrap parameterized calls in an arrow function: `onClick={() => handleDelete(item.id)}`. Passing `useState(computeHeavy())` also executes `computeHeavy()` on every re-render; pass the function reference `useState(computeHeavy)` so React runs it only once on mount.

## Diagrams

![Flowchart from left to right showing User Event calling setState to Queue State, then Render Snapshot, Diff into Commit DOM, and finally Browser Paint.](./assets/diagrams/events-and-usestate-snapshots-picture-1.svg)

## Connections

- **Interactive lesson:** [Events and useState snapshots on Quarry School](https://quarry.school/courses/react/state-events-and-forms/events-and-usestate-snapshots/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/events-and-usestate-snapshots.md)
- **Next in unit:** [Batching and immutable updates](./batching-and-immutable-updates.md)
- **Builds on:** [Components, props, and purity](../../react/components-jsx-and-rendering/components-props-and-purity.md) — Passing handler function references as props instead of invoking them during render
- **Builds on:** [Events, bubbling, and delegation](../../javascript/dom-and-browser-events/events-bubbling-and-delegation.md) — Handling event delegation, bubbling, stopPropagation, and preventDefault in React
- **Builds on:** [Scope, closures, and recursion](../../javascript/values-functions-and-scope/lexical-scope-closures-and-recursion.md) — Understanding how event handler closures capture the render's fixed state snapshot
- **Comes back in:** [Batching and immutable updates](../../react/state-events-and-forms/batching-and-immutable-updates.md) — Using functional updaters to step beyond a single render's fixed state snapshot
- **Comes back in:** [Controlled and uncontrolled forms](../../react/state-events-and-forms/controlled-and-uncontrolled-forms.md) — Controlling input values through useState and onChange handlers
- **Comes back in:** [Complex state with useReducer](../../react/reducers-context-and-effects/complex-state-with-usereducer.md) — Triggering re-renders asynchronously via dispatch without mutating the current render snapshot
- **Comes back in:** [Refs and DOM escape hatches](../../react/reducers-context-and-effects/refs-and-dom-escape-hatches.md) — Contrasting useRef mutable storage against useState render triggers
