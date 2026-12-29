---
id: 8ec18181-31b9-5eef-a3e6-2d610bf9b681
slug: complex-state-with-usereducer
title: Complex state with useReducer
summary: As a component accumulates many event handlers updating related fields together (adding, editing,
  filtering, undoing, or resetting items), scattering `useState` setters across JSX makes invariants hard
  to verify.
extractiveSummary: As a component accumulates many event handlers updating related fields together (adding,
  editing, filtering, undoing, or resetting items), scattering `useState` setters across JSX makes invariants
  hard to verify.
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
  - react/state-events-and-forms/batching-and-immutable-updates
  - react/state-events-and-forms/events-and-usestate-snapshots
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/reducers-context-and-effects/context-api-and-prop-drilling
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Complex state with useReducer

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Reducers, context, and effects on [Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/complex-state-with-usereducer/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/complex-state-with-usereducer.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

As a component accumulates many event handlers updating related fields together (adding, editing, filtering, undoing, or resetting items), scattering `useState` setters across JSX makes invariants hard to verify. `useReducer(reducer, initialState)` consolidates every state transition into a single pure function `(state, action) => nextState` outside the component.

## Core Rule

Return the next state from `(state, action) => nextState` without side effects or mutations: next state may be a primitive, the unchanged `state` reference when nothing changes, or a fresh reference when updating object or array state; when initial state requires expensive setup, pass the raw argument second and a lazy `init` function as the third argument to `useReducer`.

## Key Steps

1. Define a small `initialState` object and clear discriminated `action.type` names (`"added"`, `"toggled"`, `"cleared"`).
2. Write a pure `function reducer(state, action)` outside the component that switches on `action.type`, wraps cases declaring local `const` bindings in `{ ... }` blocks for block scope, and returns a fresh state copy (or the existing `state` when nothing changes).
3. Connect the reducer inside the component with `const [state, dispatch] = useReducer(reducer, initialState)` to receive the current state snapshot and stable `dispatch` function.
4. Replace inline multi-setter logic in event handlers with single `dispatch({ type: ... })` calls.

## Watch Out

Mutating `state.items.push(...)` and returning `state` inside a reducer breaks React's `Object.is` check and causes StrictMode double-invocations to double-add items. Also avoid reading `state` immediately after `dispatch(action)` expecting the new value: like `useState`, `dispatch` schedules the next render and does not mutate the current snapshot.

## Diagrams

![Flowchart from left to right showing UI Event calling dispatch to queue an action into Pure Reducer in Render with Prev State, checking Object.is equality on Next state to either proceed with rendering and commit DOM differences when unequal or skip the update when equal.](./assets/diagrams/complex-state-with-usereducer-picture-1.svg)

## Connections

- **Interactive lesson:** [Complex state with useReducer on Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/complex-state-with-usereducer/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/complex-state-with-usereducer.md)
- **Next in unit:** [Context API and prop drilling](./context-api-and-prop-drilling.md)
- **Builds on:** [Batching and immutable updates](../../react/state-events-and-forms/batching-and-immutable-updates.md) — Writing pure immutable state transitions that satisfy Object.is change detection
- **Builds on:** [Events and useState snapshots](../../react/state-events-and-forms/events-and-usestate-snapshots.md) — Triggering re-renders asynchronously via dispatch without mutating the current render snapshot
- **Comes back in:** [Context API and prop drilling](../../react/reducers-context-and-effects/context-api-and-prop-drilling.md) — Combining useReducer with split StateContext and DispatchContext providers
