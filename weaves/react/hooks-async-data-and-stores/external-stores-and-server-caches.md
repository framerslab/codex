---
id: 45761567-3565-5caa-ad4d-44a70c61ebfe
slug: external-stores-and-server-caches
title: External stores and query caches
summary: 'Once an application grows beyond a few local views, state naturally splits into two very different
  categories: synchronous client UI state owned by the browser (active sidebar tab, multi-step wizard
  draft, selected...'
extractiveSummary: 'Once an application grows beyond a few local views, state naturally splits into two
  very different categories: synchronous client UI state owned by the browser (active sidebar tab, multi-step
  wizard draft, selected...'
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
  - react/hooks-async-data-and-stores/async-fetching-and-cancellation
  - react/reducers-context-and-effects/context-api-and-prop-drilling
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/routing-performance-and-tooling/client-routing-and-url-state
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# External stores and query caches

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Hooks, async data, and stores on [Quarry School](https://quarry.school/courses/react/hooks-async-data-and-stores/external-stores-and-server-caches/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/hooks-async-data-and-stores/external-stores-and-server-caches.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Once an application grows beyond a few local views, state naturally splits into two very different categories: synchronous client UI state owned by the browser (active sidebar tab, multi-step wizard draft, selected filter IDs, undo stack) and asynchronous server state owned remotely by an API (user profiles, orders, notifications). Mixing both into hand-written `useEffect` calls duplicates network requests across sibling components and forces you to rebuild caching, retries, and stale-data invalidation.

## Core Rule

Manage remote API data with a keyed server-state cache (such as TanStack Query or RTK Query, invalidating query keys after mutations), use external client stores (such as Redux Toolkit slices or Zustand) for shared synchronous UI state, and optionally normalize large collections by ID when multiple views reference the same records.

## Key Steps

1. Classify each piece of state first: local component state (`useState`), URL state (router params), server cache (TanStack Query), or shared client store (Redux Toolkit / Zustand).
2. Include every parameter used by `queryFn` inside `queryKey` (for example `["issues", { status, page }]`) so distinct filters never collide in cache.
3. Call `invalidateQueries` on the affected query key prefix after a `POST`, `PATCH`, or `DELETE` mutation so subscribed views refetch updated server data.
4. Subscribe with narrow selectors (`(state) => state.cart.count`), and when storing large collections referenced by multiple views, normalize records as `{ ids, entities }` so each record lives in one canonical place.

## Watch Out

Omitting a filter parameter from a query key (writing `queryKey: ["todos"]` while fetching `/api/todos?status=${status}`) causes every filter tab to read from and overwrite the same cache entry; include every parameter read by `queryFn` in the key array (such as `["todos", status]`).

## Diagrams

![Illustrative bar chart of HTTP fetches for four sibling widgets: Raw useEffect makes 4 requests, Query cache makes 1 deduplicated request, and Fresh cache revisit makes 0 requests while cached data remains fresh.](./assets/diagrams/external-stores-and-server-caches-picture-1.svg)

## Connections

- **Interactive lesson:** [External stores and query caches on Quarry School](https://quarry.school/courses/react/hooks-async-data-and-stores/external-stores-and-server-caches/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/hooks-async-data-and-stores/external-stores-and-server-caches.md)
- **Previous in unit:** [Async fetching and cancellation](./async-fetching-and-cancellation.md)
- **Builds on:** [Async fetching and cancellation](../../react/hooks-async-data-and-stores/async-fetching-and-cancellation.md) — Replacing repetitive manual fetch effects with a keyed server-state cache
- **Builds on:** [Context API and prop drilling](../../react/reducers-context-and-effects/context-api-and-prop-drilling.md) — Choosing narrow selector subscriptions when Context would re-render too wide a subtree
- **Comes back in:** [Client routing and URL state](../../react/routing-performance-and-tooling/client-routing-and-url-state.md) — Placing bookmarkable navigation and filter parameters in the URL instead of hidden local state
