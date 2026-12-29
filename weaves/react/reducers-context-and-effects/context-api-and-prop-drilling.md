---
id: 8e03f75c-b9df-5bf3-9a89-f1deefc0ca2c
slug: context-api-and-prop-drilling
title: Context API and prop drilling
summary: Passing props explicitly is clear for one or two levels, yet threading `theme`, `currentUser`,
  or a `dispatch` callback through five intermediate layout components that never read them creates noisy
  prop drilling.
extractiveSummary: Passing props explicitly is clear for one or two levels, yet threading `theme`, `currentUser`,
  or a `dispatch` callback through five intermediate layout components that never read them creates noisy
  prop drilling.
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
  - react/reducers-context-and-effects/complex-state-with-usereducer
  - react/components-jsx-and-rendering/components-props-and-purity
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/reducers-context-and-effects/refs-and-dom-escape-hatches
  - react/hooks-async-data-and-stores/external-stores-and-server-caches
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Context API and prop drilling

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Reducers, context, and effects on [Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/context-api-and-prop-drilling/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/context-api-and-prop-drilling.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Passing props explicitly is clear for one or two levels, yet threading `theme`, `currentUser`, or a `dispatch` callback through five intermediate layout components that never read them creates noisy prop drilling. React Context lets an ancestor component provide a value to the entire subtree below it so any distant descendant can read the value from the nearest matching Provider above it via `useContext(MyContext)`. If there is no matching Provider above the consumer in the tree, `useContext` falls back to the default argument passed to `createContext(defaultValue)`; if a Provider exists above it and passes `value={undefined}`, `useContext` receives `undefined` rather than the default.

## Core Rule

Try `children` composition before adding Context; when scaling with `useReducer`, split read `StateContext` and write `DispatchContext`, and guard custom consumer hooks with a clear error when used outside their Provider.

## Key Steps

1. Create focused contexts with `createContext(null)` (splitting frequently changing state and stable `dispatch` into `StateContext` and `DispatchContext` when action-only consumers do not read state) and expose thin custom hooks (`useAuth()`, `useTasks()`, `useTasksDispatch()`) that throw a clear error if called outside the Provider.
2. Wrap the provider state and `useReducer` inside a dedicated `<TasksProvider>{children}</TasksProvider>` component so updating state inside the provider reuses the caller's existing `children` element reference.
3. Separately, when a single Context must provide a combined object rather than split contexts, memoize it with `const authValue = useMemo(() => ({ user, login }), [user, login])` and pass `value={authValue}` instead of an inline object literal so unrelated parent re-renders do not allocate a new value reference.

## Watch Out

Packing unrelated fast-changing values (such as live mouse coordinates or active search keystrokes) alongside slow-changing session data into one giant `AppContext` causes every consumer subscribed to that context to re-render on every pointer move or keystroke; split unrelated concerns into narrower contexts or keep high-frequency values local.

## Diagrams

![Tree diagram where TasksProvider wraps Layout and Section down to TaskList and AddButton, with dashed context arrows delivering StateContext directly to TaskList and DispatchContext directly to AddButton.](./assets/diagrams/context-api-and-prop-drilling-picture-1.svg)

## Connections

- **Interactive lesson:** [Context API and prop drilling on Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/context-api-and-prop-drilling/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/context-api-and-prop-drilling.md)
- **Previous in unit:** [Complex state with useReducer](./complex-state-with-usereducer.md)
- **Next in unit:** [Refs and DOM escape hatches](./refs-and-dom-escape-hatches.md)
- **Builds on:** [Complex state with useReducer](../../react/reducers-context-and-effects/complex-state-with-usereducer.md) — Combining useReducer with split StateContext and DispatchContext providers
- **Builds on:** [Components, props, and purity](../../react/components-jsx-and-rendering/components-props-and-purity.md) — Checking whether children composition removes prop drilling before introducing Context
- **Comes back in:** [External stores and query caches](../../react/hooks-async-data-and-stores/external-stores-and-server-caches.md) — Choosing narrow selector subscriptions when Context would re-render too wide a subtree
