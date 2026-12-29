---
id: 03fe64a4-bf60-51d3-8ed2-7dfa80bfef88
slug: client-routing-and-url-state
title: Client routing and URL state
summary: Single-page React applications map URL paths and query strings directly to component trees using
  a client-side router (such as React Router) built on the browser History API (`window.history.pushState`
  and `popstate`).
extractiveSummary: Single-page React applications map URL paths and query strings directly to component
  trees using a client-side router (such as React Router) built on the browser History API (`window.history.pushState`
  and `popstate`).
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
  - react/hooks-async-data-and-stores/external-stores-and-server-caches
  - javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/routing-performance-and-tooling/accessible-ui-and-aria-roles
  - react/routing-performance-and-tooling/error-boundaries-and-lazy-ui
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Client routing and URL state

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Routing, performance, and tooling on [Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/client-routing-and-url-state/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/client-routing-and-url-state.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Single-page React applications map URL paths and query strings directly to component trees using a client-side router (such as React Router) built on the browser History API (`window.history.pushState` and `popstate`). Instead of plain `<a href="/orders">` anchors that trigger full HTML document reloads and wipe memory state, router `<Link to="/orders">` and `<NavLink>` components intercept left-clicks, push a new URL entry, and swap only the matched child route inside a shared layout's `<Outlet />`.

## Core Rule

Choose the navigation API by how the transition is triggered: render `<Link>` or `<NavLink>` for ordinary clickable links so browser link features work natively, call the function returned by `useNavigate()` for imperative navigation (including post-action redirects with `{ replace: true }` and history traversal such as `navigate(-1)`), and promote shareable filter or view state out of `useState` into `useSearchParams()` or route params.

## Key Steps

1. Group shared navigation chrome inside a parent layout route that renders `<Outlet />` for nested child screens.
2. Configure the production server or host to rewrite unknown SPA paths to `index.html` so direct visits and browser reloads on `/orders/42` load the SPA entry point.

## Watch Out

Replacing `<Link to="/settings">` with `<button onClick={() => navigate("/settings")}>` or `<div onClick={...}>` breaks open-in-new-tab, link URL previews, and screen-reader link announcements.

## Diagrams

![Flowchart showing Link Click intercepted to update History pushState, feeding Route Matcher which swaps the Outlet View while keeping the shared page shell mounted.](./assets/diagrams/client-routing-and-url-state-picture-1.svg)

## Connections

- **Interactive lesson:** [Client routing and URL state on Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/client-routing-and-url-state/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/client-routing-and-url-state.md)
- **Next in unit:** [Accessible UI and ARIA roles](./accessible-ui-and-aria-roles.md)
- **Builds on:** [External stores and query caches](../../react/hooks-async-data-and-stores/external-stores-and-server-caches.md) — Placing bookmarkable navigation and filter parameters in the URL instead of hidden local state
- **Builds on:** [Forms, timers, URLs, and storage](../../javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md) — Parsing path segments and query strings with URL and URLSearchParams
- **Comes back in:** [Error boundaries and lazy UI](../../react/routing-performance-and-tooling/error-boundaries-and-lazy-ui.md) — Wrapping lazy-loaded routes in Error Boundaries and Suspense fallbacks
