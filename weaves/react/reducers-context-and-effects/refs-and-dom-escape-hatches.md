---
id: 5d5281af-5975-553c-9132-f3b21f526df5
slug: refs-and-dom-escape-hatches
title: Refs and DOM escape hatches
summary: Sometimes a component must remember information between renders without re-rendering when that
  information changes, such as a `setInterval` timer ID, a previous scroll position, or an imperative
  handle to a browser DOM...
extractiveSummary: Sometimes a component must remember information between renders without re-rendering
  when that information changes, such as a `setInterval` timer ID, a previous scroll position, or an imperative
  handle to a browser DOM...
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
  - react/reducers-context-and-effects/context-api-and-prop-drilling
  - react/state-events-and-forms/events-and-usestate-snapshots
  - javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/reducers-context-and-effects/useeffect-deps-and-cleanup
  - react/routing-performance-and-tooling/accessible-ui-and-aria-roles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Refs and DOM escape hatches

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Reducers, context, and effects on [Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/refs-and-dom-escape-hatches/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/refs-and-dom-escape-hatches.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Sometimes a component must remember information between renders without re-rendering when that information changes, such as a `setInterval` timer ID, a previous scroll position, or an imperative handle to a browser DOM element. Calling `const ref = useRef(initialValue)` returns a persistent plain object `{ current: initialValue }` that survives every render and lets you mutate `ref.current` directly without scheduling a React render.

## Core Rule

Ask whether changing a value must change the rendered output: if yes, store it in `useState` (or compute it from props and state); if no, store the mutable value or DOM handle in `useRef` and read or write `ref.current` inside event handlers, effects, or ref callbacks during commit (outside one-time lazy initialization during render).

## Key Steps

1. Initialize DOM refs with `useRef(null)` and attach them to the JSX host element with `ref={inputRef}`.
2. Access `inputRef.current` inside event handlers or `useEffect` callbacks, guarding with optional chaining (`inputRef.current?.focus()`).
3. Store interval or timeout IDs in a ref (`timerRef.current = setInterval(...)`) so a Stop button or cleanup function can call `clearInterval(timerRef.current)`.
4. Avoid mutating DOM nodes managed by React (such as calling `node.remove()` or editing `innerHTML` on React-owned children), which can cause reconciliation errors.

## Watch Out

Storing rendered UI data in `countRef.current += 1` and displaying `<span>{countRef.current}</span>` leaves the screen stale because mutating `ref.current` never schedules a React re-render; values that must update JSX belong in `useState` instead.

## Diagrams

![Comparison table contrasting useState and useRef across render persistence, re-render scheduling (setting a different state schedules a re-render vs no re-render), direct mutability, and reading during render (one-time init exception).](./assets/diagrams/refs-and-dom-escape-hatches-picture-1.svg)

## Connections

- **Interactive lesson:** [Refs and DOM escape hatches on Quarry School](https://quarry.school/courses/react/reducers-context-and-effects/refs-and-dom-escape-hatches/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/reducers-context-and-effects/refs-and-dom-escape-hatches.md)
- **Previous in unit:** [Context API and prop drilling](./context-api-and-prop-drilling.md)
- **Next in unit:** [useEffect deps and cleanup](./useeffect-deps-and-cleanup.md)
- **Builds on:** [Events and useState snapshots](../../react/state-events-and-forms/events-and-usestate-snapshots.md) — Contrasting useRef mutable storage against useState render triggers
- **Builds on:** [Forms, timers, URLs, and storage](../../javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md) — Storing interval and timeout handles so they can be cleared cleanly
- **Comes back in:** [Accessible UI and ARIA roles](../../react/routing-performance-and-tooling/accessible-ui-and-aria-roles.md) — Remembering a trigger element ref to restore keyboard focus when a dialog closes
