---
id: 3db8da47-c080-555f-a4bf-f669b6122f45
slug: accessible-forms-labels-and-controls
title: Accessible forms and controls
summary: HTML forms gather structured user input using semantic controls bound to visible labels, grouped
  with fieldset and legend, and checked by native constraint validation.
extractiveSummary: HTML forms gather structured user input using semantic controls bound to visible labels,
  grouped with fieldset and legend, and checked by native constraint validation.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - html-and-css
  - semantic-html-and-forms
tags:
- computing
- distilled-summary
- html-and-css
- quarry-school
- semantic-html-and-forms
relationships:
  prerequisites: &id001
  - html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg
  - html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text
  requires: *id001
  references: []
  seeAlso:
  - react/state-events-and-forms/controlled-and-uncontrolled-forms
  - react/routing-performance-and-tooling/accessible-ui-and-aria-roles
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Accessible forms and controls

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Semantic HTML and forms on [Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

HTML forms gather structured user input using semantic controls bound to visible labels, grouped with fieldset and legend, and checked by native constraint validation. Pairing labelable data-entry inputs with visible labels exposes accessible names, specific input types enable native browser validation and touch-keyboard hints, and native button elements include built-in focus and Enter/Space activation in browsers.

## Core Rule

Give labelable data-entry controls visible labels through matching for/id attributes or label wrapping (buttons can use their own text, and hidden inputs cannot have associated labels), group related radios or checkboxes with fieldset and legend, use native input types and validation attributes, and reserve a for navigation and button for actions.

## Key Steps

1. Pair each labelable data-entry control (input, select, or textarea, excluding hidden inputs) with a visible label using matching for and id attributes or label wrapping, and name buttons with clear text content.
2. Wrap mutually exclusive radio buttons or related checkboxes inside a fieldset whose first child is a legend stating the question.
3. Choose semantic input types (email, number, date) and add native constraints such as required and autocomplete tokens.
4. Use button type submit inside forms, button type button for non-submitting controls, and a href only when navigating to another address.

## Watch Out

Using placeholder text as a substitute for a visible label fails usability and accessibility: the hint disappears the instant the user starts typing, often lacks contrast, and is not a reliable accessible name. Also remember that a button inside a form defaults to type submit; set type button explicitly on any button that should not submit the form.

## Diagrams

![Flowchart from form to fieldset plus legend, then label for id, then Valid input decision: Yes goes to Submit form; No goes to Show error.](./assets/diagrams/accessible-forms-labels-and-controls-picture-1.svg)

## Connections

- **Interactive lesson:** [Accessible forms and controls on Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls.md)
- **Previous in unit:** [Embedded media, captions and SVG](./embedded-media-captions-and-svg.md)
- **Builds on:** [Links, lists and image alt text](../../html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text.md) — Reserving the a element with href for URL navigation while using button for actions
- **Comes back in:** [Controlled and uncontrolled forms](../../react/state-events-and-forms/controlled-and-uncontrolled-forms.md) — Pairing form inputs with semantic labels and ARIA validation feedback
- **Comes back in:** [Accessible UI and ARIA roles](../../react/routing-performance-and-tooling/accessible-ui-and-aria-roles.md) — Building on native semantic buttons, links, labels, and dialogs before adding ARIA
