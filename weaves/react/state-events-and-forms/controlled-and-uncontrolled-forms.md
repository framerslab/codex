---
id: a69378f2-db02-5ab6-a1ec-a75b2cfea942
slug: controlled-and-uncontrolled-forms
title: Controlled and uncontrolled forms
summary: React supports two clear patterns for HTML form controls (`<input>`, `<textarea>`, `<select>`).
extractiveSummary: React supports two clear patterns for HTML form controls (`<input>`, `<textarea>`,
  `<select>`).
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - state-events-and-forms
tags:
- computing
- distilled-summary
- quarry-school
- react
- state-events-and-forms
relationships:
  prerequisites: &id001
  - react/state-events-and-forms/batching-and-immutable-updates
  - react/state-events-and-forms/events-and-usestate-snapshots
  - javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage
  - html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/state-events-and-forms/lifting-state-and-derived-values
  - react/routing-performance-and-tooling/accessible-ui-and-aria-roles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Controlled and uncontrolled forms

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → State, events, and forms on [Quarry School](https://quarry.school/courses/react/state-events-and-forms/controlled-and-uncontrolled-forms/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/controlled-and-uncontrolled-forms.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

React supports two clear patterns for HTML form controls (`<input>`, `<textarea>`, `<select>`). A controlled input keeps its value in React state: for text inputs you pass `value={email}` and update it in `onChange={(e) => setEmail(e.target.value)}`, while for checkboxes you pass `checked={agreed}` and update it from `e.target.checked`. Because React drives every keystroke, controlled inputs support live character counters, instant inline validation, input formatting, and conditional submit button enabling.

## Core Rule

Keep each form input in one control mode for its entire lifetime (driving controlled inputs through React state plus `onChange`, or leaving uncontrolled inputs to the DOM), call `event.preventDefault()` in `<form onSubmit>` when canceling the browser's default form submission, and read uncontrolled values via `new FormData(event.currentTarget)` from enabled named controls or via a DOM ref.

## Key Steps

1. Initialize controlled field state with a string (`useState("")` or `useState(initialEmail)`) for text/select inputs and a boolean (`useState(false)`) for checkboxes (`checked` + `e.target.checked`).
2. Attach submission logic to `<form onSubmit={handleSubmit}>` rather than a button's `onClick` so pressing Enter in a single-line text field inside a form with a submit control submits the form through HTML form submission.
3. Derive submit readiness (`Object.keys(errors).length === 0`) from the error map during render rather than storing a duplicate `isValid` boolean in state, and choose on-input validation for live guidance, on-blur validation after leaving a field, or on-submit validation for one-pass checks.
4. Use `defaultValue` and `new FormData(e.currentTarget)` when fields do not need per-keystroke React state.

## Watch Out

Passing `value={text}` without an `onChange` handler locks the `<input>` so typing appears frozen. Likewise, initializing `const [name, setName] = useState()` (which is `undefined`) and later calling `setName("Ada")` switches an input from uncontrolled to controlled and triggers a React warning.

## Diagrams

![Flowchart comparing Controlled Input (React state owner, value with onChange for text inputs and checked with onChange for checkboxes and radios, validation on input, blur, or submit, file inputs unsupported) against Uncontrolled Input (DOM node owner, defaultValue and defaultChecked initial-value props, validation on input, blur, or submit, file inputs read via ref .files or FormData).](./assets/diagrams/controlled-and-uncontrolled-forms-picture-1.svg)

## Connections

- **Interactive lesson:** [Controlled and uncontrolled forms on Quarry School](https://quarry.school/courses/react/state-events-and-forms/controlled-and-uncontrolled-forms/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/controlled-and-uncontrolled-forms.md)
- **Previous in unit:** [Batching and immutable updates](./batching-and-immutable-updates.md)
- **Next in unit:** [Lifting state and derived values](./lifting-state-and-derived-values.md)
- **Builds on:** [Events and useState snapshots](../../react/state-events-and-forms/events-and-usestate-snapshots.md) — Controlling input values through useState and onChange handlers
- **Builds on:** [Forms, timers, URLs, and storage](../../javascript/dom-and-browser-events/forms-timers-urls-and-browser-storage.md) — Cancelling default form submission and reading uncontrolled form controls with FormData
- **Builds on:** [Accessible forms and controls](../../html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls.md) — Pairing form inputs with semantic labels and ARIA validation feedback
- **Comes back in:** [Lifting state and derived values](../../react/state-events-and-forms/lifting-state-and-derived-values.md) — Passing value and onChange callbacks from a shared parent into controlled child inputs
- **Comes back in:** [Accessible UI and ARIA roles](../../react/routing-performance-and-tooling/accessible-ui-and-aria-roles.md) — Wiring unique IDs from useId() to label htmlFor and aria-describedby validation messages
