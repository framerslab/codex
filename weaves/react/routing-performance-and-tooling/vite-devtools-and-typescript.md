---
id: 4278a772-0d15-54de-ba40-8df16fbb7afc
slug: vite-devtools-and-typescript
title: Vite, DevTools, and TypeScript
summary: 'Modern client-side React projects use Vite for development and production builds: in development,
  Vite serves native ES modules directly with Hot Module Replacement (HMR) via Fast Refresh (preserving
  component state...'
extractiveSummary: 'Modern client-side React projects use Vite for development and production builds:
  in development, Vite serves native ES modules directly with Hot Module Replacement (HMR) via Fast Refresh
  (preserving component state...'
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
  - react/routing-performance-and-tooling/profiling-memoization-and-tests
  - javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Vite, DevTools, and TypeScript

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Routing, performance, and tooling on [Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/vite-devtools-and-typescript/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/vite-devtools-and-typescript.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Modern client-side React projects use Vite for development and production builds: in development, Vite serves native ES modules directly with Hot Module Replacement (HMR) via Fast Refresh (preserving component state while you edit JSX), and for production `vite build` bundles, tree-shakes, minifies, and splits dynamic `import()` chunks into separate hashed files. By default, Vite exposes built-in client env fields (such as `MODE` and `DEV`) plus environment variables matching its configurable `VITE_` prefix via `import.meta.env`, which inlines those values into client JavaScript.

## Core Rule

Never place secrets in `VITE_*` client env vars, inspect live props and commit flamegraphs in React DevTools, type component props with `React.ReactNode` for `children`, and annotate nullable `useState<T | null>(null)` and DOM `useRef<HTMLElement>(null)` explicitly.

## Key Steps

1. Scaffold and build React apps with Vite (`npm create vite@latest`), putting public build-time config under `VITE_` env keys and keeping private keys on the server.
2. Enable "Record why each component rendered" in React DevTools Profiler to trace commits back to their changing prop, state, or hook.
3. Type component props as plain `interface` or `type` definitions, using `React.ReactNode` for `children` and specific React event types (`React.ChangeEvent<HTMLInputElement>`) for handlers, and run `tsc --noEmit` to type-check `.tsx` files.
4. Model `useReducer` actions as a TypeScript discriminated union (for example, `type Action = { type: "added"; id: string } | { type: "cleared" }`) so each `switch (action.type)` branch narrows its payload automatically, and supply explicit hook generics whenever an initial value cannot express the full union type.

## Watch Out

Defining a public client setting in `.env` without the `VITE_` prefix (such as `API_URL` instead of `VITE_API_URL`) leaves `import.meta.env.API_URL` as `undefined` in browser code because Vite exposes only built-in fields (`MODE`, `DEV`) and keys matching its configured prefix.

## Diagrams

![Illustrative bar chart comparing initial JavaScript bundle sizes in kilobytes across three setups: Single bundle 240 KB, Lazy routes 85 KB, and Lazy plus charts 60 KB.](./assets/diagrams/vite-devtools-and-typescript-picture-1.svg)

## Connections

- **Interactive lesson:** [Vite, DevTools, and TypeScript on Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/vite-devtools-and-typescript/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/vite-devtools-and-typescript.md)
- **Previous in unit:** [Profiling, memoizing, and tests](./profiling-memoization-and-tests.md)
- **Builds on:** [Error boundaries and lazy UI](../../react/routing-performance-and-tooling/error-boundaries-and-lazy-ui.md) — Splitting dynamic import() chunks into separate Vite production files
- **Builds on:** [Profiling, memoizing, and tests](../../react/routing-performance-and-tooling/profiling-memoization-and-tests.md) — Recording commit flamegraphs in React DevTools Profiler to identify render triggers
- **Builds on:** [Static types with TypeScript](../../javascript/asynchronous-javascript-and-modules/static-types-with-typescript-intro.md) — Typing React component props, DOM events, nullable state unions, and refs in TypeScript
