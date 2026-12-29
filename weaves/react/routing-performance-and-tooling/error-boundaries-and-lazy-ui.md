---
id: 6a3acec6-6ea4-5651-898a-68bb0a1a20b0
slug: error-boundaries-and-lazy-ui
title: Error boundaries and lazy UI
summary: By default, an uncaught JavaScript error thrown while rendering any component unmounts the entire
  React tree, leaving the user with a blank white screen.
extractiveSummary: By default, an uncaught JavaScript error thrown while rendering any component unmounts
  the entire React tree, leaving the user with a blank white screen.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - routing-performance-and-tooling
tags:
- computing
- distilled-summary
- quarry-school
- react
- routing-performance-and-tooling
relationships:
  prerequisites: &id001
  - react/routing-performance-and-tooling/accessible-ui-and-aria-roles
  - react/routing-performance-and-tooling/client-routing-and-url-state
  - javascript/objects-arrays-and-prototypes/error-handling-and-debugging
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/routing-performance-and-tooling/profiling-memoization-and-tests
  - react/routing-performance-and-tooling/vite-devtools-and-typescript
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Error boundaries and lazy UI

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Routing, performance, and tooling on [Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/error-boundaries-and-lazy-ui/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/error-boundaries-and-lazy-ui.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

By default, an uncaught JavaScript error thrown while rendering any component unmounts the entire React tree, leaving the user with a blank white screen. An Error Boundary is a wrapper component that catches render, lifecycle, and constructor errors anywhere in its child subtree, logs the error details for monitoring, and renders a fallback UI while keeping sibling navigation and other panels mounted.

## Core Rule

Wrap routes and fragile subtrees in Error Boundaries (or a tested wrapper like `react-error-boundary`) with a reset path, use `try`/`catch` inside event handlers, and place `<Suspense fallback={...}>` around every `React.lazy` component.

## Key Steps

1. Implement the boundary as a class component with `static getDerivedStateFromError()` returning `{ hasError: true }`, `componentDidCatch(error, info)` forwarding diagnostics, and a reset callback (`this.setState({ hasError: false })` or changing the boundary's `key` prop from the parent) wired to a Retry button when re-rendering with updated inputs.
2. Place a top-level Error Boundary around the whole app plus finer-grained boundaries around independent panels such as charts or sidebars.
3. Wrap risky event-handler code inside `try { ... } catch (err) { setActionError(err.message); }` and render `actionError` inline in JSX, since direct throws inside `onClick` or `onSubmit` bypass surrounding Error Boundaries.
4. Declare `const SettingsPage = lazy(() => import("./SettingsPage"))` at module top level (never inside another component) and render it inside `<Suspense fallback={<Loading />}>`.

## Watch Out

An Error Boundary catches render, lifecycle, and constructor errors only in components below it in its child subtree, not errors thrown inside the Error Boundary's own render method or fallback UI; keep fallback markup minimal and place a top-level boundary above local boundaries so a failing local fallback does not unmount the whole tree.

## Diagrams

![Component tree diagram where App renders NavBar (stays live) and ErrorBoundary; if ChartWidget throws during render, ErrorBoundary catches it and renders FallbackPanel + Retry.](./assets/diagrams/error-boundaries-and-lazy-ui-picture-1.svg)

## Connections

- **Interactive lesson:** [Error boundaries and lazy UI on Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/error-boundaries-and-lazy-ui/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/error-boundaries-and-lazy-ui.md)
- **Previous in unit:** [Accessible UI and ARIA roles](./accessible-ui-and-aria-roles.md)
- **Next in unit:** [Profiling, memoizing, and tests](./profiling-memoization-and-tests.md)
- **Builds on:** [Client routing and URL state](../../react/routing-performance-and-tooling/client-routing-and-url-state.md) — Wrapping lazy-loaded routes in Error Boundaries and Suspense fallbacks
- **Builds on:** [Error handling and debugging](../../javascript/objects-arrays-and-prototypes/error-handling-and-debugging.md) — Handling event-handler exceptions with try/catch where Error Boundaries do not catch
- **Comes back in:** [Vite, DevTools, and TypeScript](../../react/routing-performance-and-tooling/vite-devtools-and-typescript.md) — Splitting dynamic import() chunks into separate Vite production files
