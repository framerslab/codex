---
id: 8b6c970c-4ca7-5614-8b75-864dcb9c5638
slug: links-lists-and-images-with-alt-text
title: Links, lists and image alt text
summary: Hyperlinks connect pages and in-page anchors, lists express ordered, unordered, or term-definition
  relationships, and image elements carry alternative text that stands in for visual information.
extractiveSummary: Hyperlinks connect pages and in-page anchors, lists express ordered, unordered, or
  term-definition relationships, and image elements carry alternative text that stands in for visual information.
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
  - html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/semantic-html-and-forms/accessible-data-tables
  - html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg
  - html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Links, lists and image alt text

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Semantic HTML and forms on [Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Hyperlinks connect pages and in-page anchors, lists express ordered, unordered, or term-definition relationships, and image elements carry alternative text that stands in for visual information. Choosing descriptive link text, the right list type, and accurate alt attributes makes navigation and media understandable even when images fail to load or a screen reader reads the page aloud.

## Core Rule

Use ul for unordered groups, ol for ordered steps, and dl for term-description pairs; write link text that communicates the link's purpose; and reserve image space with accurate width and height attributes or an equivalent layout rule such as CSS aspect-ratio, plus alt text that conveys the image's information, describes the destination or action for a functional image (such as the sole content of a link), or is empty for decoration.

## Key Steps

1. Choose ul for navigation and item groups, ol for numbered sequences, and dl with dt and dd for key-value descriptions.
2. Write descriptive anchor text inside each a element so the destination makes sense even when read on its own.
3. Add width and height attributes matching the image's natural pixels to reserve layout space before download finishes.
4. Write concise alt text stating what an informative image communicates, or set alt to an empty string for purely decorative flourishes.

## Watch Out

Omitting the alt attribute is NOT the same as setting alt to an empty string. When alt is missing, screen readers assume the image might matter and often read the file URL aloud. Also avoid starting alt text with Image of or Picture of, because assistive technology already announces the graphic role.

## Diagrams

![Flowchart from Image to Info or function decision: Yes leads to Write alt for info or action then Available to assistive technology; No leads to Empty alt for decoration then Skipped.](./assets/diagrams/links-lists-and-images-with-alt-text-picture-1.svg)

## Connections

- **Interactive lesson:** [Links, lists and image alt text on Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text.md)
- **Previous in unit:** [Document structure and landmarks](./document-structure-metadata-and-landmarks.md)
- **Next in unit:** [Accessible HTML data tables](./accessible-data-tables.md)
- **Builds on:** [Document structure and landmarks](../../html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks.md) — Placing primary navigation links inside the nav semantic landmark
- **Comes back in:** [Accessible HTML data tables](../../html-and-css/semantic-html-and-forms/accessible-data-tables.md) — Choosing a list for one-dimensional items and a table only for two-dimensional records
- **Comes back in:** [Embedded media, captions and SVG](../../html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg.md) — Exposing informative graphics with an accessible name and hiding decorative graphics from screen readers
- **Comes back in:** [Accessible forms and controls](../../html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls.md) — Reserving the a element with href for URL navigation while using button for actions
