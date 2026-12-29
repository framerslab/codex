---
id: 8ec707b3-82ed-50ff-b32e-49e55f805eb5
slug: accessible-ui-and-aria-roles
title: Accessible UI and ARIA roles
summary: Accessible React interfaces start with native semantic HTML elements (`<button>` for actions,
  `<a href>` for navigation, `<label htmlFor>` paired with inputs, `<nav>`, `<main>`, and `<dialog>`)
  because browsers wire...
extractiveSummary: Accessible React interfaces start with native semantic HTML elements (`<button>` for
  actions, `<a href>` for navigation, `<label htmlFor>` paired with inputs, `<nav>`, `<main>`, and `<dialog>`)
  because browsers wire...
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
  - react/routing-performance-and-tooling/client-routing-and-url-state
  - react/state-events-and-forms/controlled-and-uncontrolled-forms
  - react/reducers-context-and-effects/refs-and-dom-escape-hatches
  - html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/routing-performance-and-tooling/error-boundaries-and-lazy-ui
  - react/routing-performance-and-tooling/profiling-memoization-and-tests
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Accessible UI and ARIA roles

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Routing, performance, and tooling on [Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/accessible-ui-and-aria-roles/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/accessible-ui-and-aria-roles.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Accessible React interfaces start with native semantic HTML elements (`<button>` for actions, `<a href>` for navigation, `<label htmlFor>` paired with inputs, `<nav>`, `<main>`, and `<dialog>`) because browsers wire keyboard activation (`Enter` and `Space` for buttons, `Enter` for links), tab order, and accessibility-tree roles into them automatically. The First Rule of ARIA is to use a native HTML element whenever one already provides the required semantics and behavior rather than rebuilding a control out of `<div onClick>`.

## Core Rule

Default to native HTML semantics first (adding ARIA only for accessible names, roles, states, properties, or relationships native HTML cannot supply) and treat `useId()` as a DOM-attribute linker rather than a list key; whenever a client-side update changes UI without a page reload, decide separately whether it requires moving keyboard focus (as when opening or closing a modal overlay) and whether it requires updating an already-mounted live region (as for async status or errors, whereas routine background updates may require neither).

## Key Steps

1. Use `<button type="button">` for non-submit actions inside forms because a `<button>` inside a `<form>` defaults to `type="submit"`, so omitting `type="button"` submits the form on click.
2. Generate unique per-instance IDs inside reusable form components with `useId()`, matching `<label htmlFor>` to the input's `id` and pointing `aria-describedby` to a separate hint or error element's `id`.
3. Expose toggle state with `aria-expanded={open}` and `aria-controls={panelId}` on disclosure triggers, and keep `aria-label` on icon-only buttons.
4. Keep a `<div role="status" aria-live="polite">` mounted in the DOM and update its text when async actions finish so screen readers announce the change.

## Watch Out

Clickable `<div onClick={save}>Save</div>` elements cannot be reached by Tab, ignore Enter and Space, and vanish from screen-reader button lists unless you manually reimplement `role`, `tabIndex`, and keyboard handlers; use `<button type="button">` instead. Also avoid mounting a new `<div role="status">Saved</div>` on the exact render you show text; many screen readers announce changes only inside an already-mounted live region.

## Diagrams

![Table showing semantic HTML tags and ARIA roles with expected keyboard or announcement behavior for Action buttons (Enter Space), Navigation links (Enter), Modal dialogs (Tab and Shift+Tab cycle, Esc closes), and Status updates using role=status (polite live announcements).](./assets/diagrams/accessible-ui-and-aria-roles-picture-1.svg)

## Connections

- **Interactive lesson:** [Accessible UI and ARIA roles on Quarry School](https://quarry.school/courses/react/routing-performance-and-tooling/accessible-ui-and-aria-roles/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/routing-performance-and-tooling/accessible-ui-and-aria-roles.md)
- **Previous in unit:** [Client routing and URL state](./client-routing-and-url-state.md)
- **Next in unit:** [Error boundaries and lazy UI](./error-boundaries-and-lazy-ui.md)
- **Builds on:** [Controlled and uncontrolled forms](../../react/state-events-and-forms/controlled-and-uncontrolled-forms.md) — Wiring unique IDs from useId() to label htmlFor and aria-describedby validation messages
- **Builds on:** [Refs and DOM escape hatches](../../react/reducers-context-and-effects/refs-and-dom-escape-hatches.md) — Remembering a trigger element ref to restore keyboard focus when a dialog closes
- **Builds on:** [Accessible forms and controls](../../html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls.md) — Building on native semantic buttons, links, labels, and dialogs before adding ARIA
- **Comes back in:** [Profiling, memoizing, and tests](../../react/routing-performance-and-tooling/profiling-memoization-and-tests.md) — Querying rendered components by ARIA role and label text in Testing Library
