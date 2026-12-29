---
id: df29a2be-760b-5610-b55e-e5dfaab74757
slug: profiling-memoization-and-tests
title: Profiling, memoizing, and tests
summary: Before optimizing any React render, measure first with the Profiler so you only memoize real
  bottlenecks.
extractiveSummary: Before optimizing any React render, measure first with the Profiler so you only memoize
  real bottlenecks.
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
  - react/routing-performance-and-tooling/error-boundaries-and-lazy-ui
  - react/routing-performance-and-tooling/accessible-ui-and-aria-roles
  - react/state-events-and-forms/batching-and-immutable-updates
  - javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/routing-performance-and-tooling/vite-devtools-and-typescript
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Profiling, memoizing, and tests

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Routing, performance, and tooling on [Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/profiling-memoization-and-tests/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/profiling-memoization-and-tests.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Before optimizing any React render, measure first with the Profiler so you only memoize real bottlenecks. First check structural patterns that need no memoization hooks: moving state down closer to the component that reads it, and passing static subtrees as `children` so changing wrapper state skips re-rendering `children`. When the React DevTools Profiler confirms a slow render (such as filtering 10,000 rows or rendering a heavy chart on every keystroke), reach for targeted memoization.

## Core Rule

Gate memoization on a measured Profiler bottleneck after checking structural isolation: `React.memo` compares each prop with `Object.is` by default and uses a custom comparator whenever one is supplied, `useCallback` and `useMemo` stabilize function or value references for memoized children or Hook dependency arrays (or cache a slow calculation directly), and component tests should assert user-visible DOM behavior (preferring accessible role and label queries such as `getByRole`, `getByLabelText`, `findByRole`, and `findByLabelText`, or `queryBy*` queries such as `queryByText` when asserting absence) rather than internal hook state.

## Key Steps

1. Record an interaction in React DevTools Profiler (with CPU throttling) to locate slow commits and inspect why each component re-rendered.
2. After isolating changing state in a smaller child or passing static subtrees via `children`, record a second Profiler commit for the same interaction and confirm the unaffected sibling no longer appears as a slow render before adding any memoization hook.
3. When wrapping a slow child in `React.memo`, keep every object or function prop reference stable via `useMemo`, `useCallback`, or module-scope definitions.
4. Write integration tests with `render(<Component />)`, `userEvent.setup()`, `getByRole`, `getByLabelText`, and `await screen.findByRole(...)` instead of inspecting internal hook state.

## Watch Out

Wrapping a child in `React.memo(Chart)` while passing an inline object `<Chart options={{ dark: true }} />` defeats memoization because `{ dark: true } !== { dark: true }` on every parent render. In tests, querying by `data-testid` everywhere bypasses checking labels and button roles; querying by `getByRole` and `getByLabelText` requires elements to expose their roles and accessible names in the DOM.

## Diagrams

![Table summarizing React.memo, useMemo, and useCallback by what each caches and when each is used.](./assets/diagrams/profiling-memoization-and-tests-picture-1.svg)

## Connections

- **Interactive lesson:** [Profiling, memoizing, and tests on Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/profiling-memoization-and-tests/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/profiling-memoization-and-tests.md)
- **Previous in unit:** [Error boundaries and lazy UI](./error-boundaries-and-lazy-ui.md)
- **Next in unit:** [Vite, DevTools, and TypeScript](./vite-devtools-and-typescript.md)
- **Builds on:** [Accessible UI and ARIA roles](../../react/routing-performance-and-tooling/accessible-ui-and-aria-roles.md) — Querying rendered components by ARIA role and label text in Testing Library
- **Builds on:** [Batching and immutable updates](../../react/state-events-and-forms/batching-and-immutable-updates.md) — Relying on Object.is reference equality to skip child renders in React.memo
- **Builds on:** [ES modules and testing basics](../../javascript/asynchronous-javascript-and-modules/es-modules-and-testing-basics.md) — Writing focused automated checks against observable behavior and expected outcomes
- **Comes back in:** [Vite, DevTools, and TypeScript](../../react/routing-performance-and-tooling/vite-devtools-and-typescript.md) — Recording commit flamegraphs in React DevTools Profiler to identify render triggers
