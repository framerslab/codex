---
id: e98e98f4-e4d8-5268-a936-2b7b46f93af5
slug: events-bubbling-and-delegation
title: Events, bubbling, and delegation
summary: Browser events notify JavaScript when users click, type, or submit.
extractiveSummary: Browser events notify JavaScript when users click, type, or submit.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - dom-and-browser-events
tags:
- computing
- distilled-summary
- dom-and-browser-events
- javascript
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/dom-and-browser-events/querying-and-updating-the-dom-safely
  - javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls
  requires: *id001
  references: []
  seeAlso:
  - javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage
  - react/state-events-and-forms/events-and-usestate-snapshots
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Events, bubbling, and delegation

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → DOM and browser events on [Quarry School](https://quarry.school/courses/javascript/dom-and-browser-events/events-bubbling-and-delegation/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/dom-and-browser-events/events-bubbling-and-delegation.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Browser events notify JavaScript when users click, type, or submit. Dispatch follows up to three phases: capture down to the target, target execution, and, for events that bubble, bubbling back up through ancestors (events such as `focus` and `blur` do not bubble). Event delegation attaches one listener to a shared ancestor for bubbling events, verifies that `event.target` is an `Element`, and matches targets with `event.target.closest(...)`, covering child elements present at setup and child elements added later.

## Core Rule

Delegate bubbling events on the nearest stable ancestor: check that `event.target` is an `Element` (`event.target instanceof Element`) before calling `event.target.closest(selector)` (an event target can be a `Text` node, which has no `closest` method), verify that the match is within `event.currentTarget`, and keep `preventDefault()` (canceling a cancelable event's default action from a non-passive listener) and `stopPropagation()` (stopping further propagation along the event path) distinct.

## Key Steps

1. Attach one `addEventListener("click", onListClick)` handler to the stable container element rather than each child.
2. Inside `onListClick(event)`, verify `event.target instanceof Element` before calling `const btn = event.target.closest("button[data-id]")`, and return early if `!btn` or `!event.currentTarget.contains(btn)`.
3. Read item metadata from `btn.dataset.id` and run the requested action.
4. Call `event.preventDefault()` from a non-passive listener only when suppressing a cancelable event's native browser behavior (like link navigation), and avoid `stopPropagation()` unless other listeners along the event path truly must not observe the event.

## Watch Out

Checking `if (event.target.tagName === "BUTTON")` fails whenever the button contains a nested icon or text span, because `event.target` is the inner span rather than the button. Instead, check `event.target instanceof Element` before calling `event.target.closest("button")` (and confirm the match sits inside `event.currentTarget`). Remember that `focus` and `blur` do not bubble (`focusin` and `focusout` do).

## Diagrams

![Sequence diagram connecting document, ul.list, and button lifelines with downward arrows to button and upward dashed arrows back through ul.list to document.](./assets/diagrams/events-bubbling-and-delegation-picture-1.svg)

## Connections

- **Interactive lesson:** [Events, bubbling, and delegation on Quarry School](https://quarry.school/courses/javascript/dom-and-browser-events/events-bubbling-and-delegation/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/dom-and-browser-events/events-bubbling-and-delegation.md)
- **Previous in unit:** [Querying and updating the DOM](./querying-and-updating-the-dom-safely.md)
- **Next in unit:** [Forms, timers, URLs, and storage](./forms-timers-urls-and-browser-storage.md)
- **Builds on:** [Querying and updating the DOM](../../javascript/dom-and-browser-events/querying-and-updating-the-dom-safely.md) — Matching elements in the DOM tree with CSS selectors
- **Builds on:** [Functions, arrows, and callbacks](../../javascript/values-functions-and-scope/functions-arrow-syntax-and-higher-order-calls.md) — Passing a handler function reference to addEventListener
- **Comes back in:** [Forms, timers, URLs, and storage](../../javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md) — Cancelling default form submission behavior with event.preventDefault()
- **Comes back in:** [Events and useState snapshots](../../react/state-events-and-forms/events-and-usestate-snapshots.md) — Handling event delegation, bubbling, stopPropagation, and preventDefault in React
