---
id: 9a77c5e3-0c90-5931-83e9-b3e4d2a61cd4
slug: media-queries-and-container-queries
title: Media and container queries
summary: Responsive CSS adapts layouts to both the browser viewport and each component's own parent box.
extractiveSummary: Responsive CSS adapts layouts to both the browser viewport and each component's own
  parent box.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - html-and-css
  - responsive-design-and-polish
tags:
- computing
- distilled-summary
- html-and-css
- quarry-school
- responsive-design-and-polish
relationships:
  prerequisites: &id001
  - html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks
  - html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Media and container queries

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Responsive design and polish on [Quarry School](https://quarry.school/courses/html-and-css/responsive-design-and-polish/media-queries-and-container-queries/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/responsive-design-and-polish/media-queries-and-container-queries.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Responsive CSS adapts layouts to both the browser viewport and each component's own parent box. Mobile-first @media queries add columns and page-level breakpoints as screen width grows from 320px up, while @container queries switch a reusable card between stacked and side-by-side layouts based on its container's width.

## Core Rule

Write single-column base styles first, add viewport breakpoints with @media (min-width: ...) in rem for page shells, and use container-type: inline-size with @container rules so reusable components adapt to their parent wrapper.

## Key Steps

1. Build and test the default single-column layout at 320px wide with zero horizontal scrolling (including max-width: 100%; height: auto on images) before writing any breakpoint.
2. Add mobile-first @media (min-width: 48rem) and @media (min-width: 64rem) rules to expand page-level Grid tracks where content actually has room.
3. Put container-type: inline-size on a component's wrapper (not on the queried child itself) so @container queries measure the wrapper width.
4. Write @container (min-width: 28rem) rules to shift a card from vertical stack to horizontal two-column layout whenever its slot is wide enough.

## Watch Out

An element cannot query its own container size: putting container-type: inline-size directly on .weather-card and then styling .weather-card inside @container will never match. Always place container-type on the outer wrapper element and style its descendants inside @container. Also avoid container-type: size unless the wrapper has an explicit height, because size containment collapses auto height to 0.

## Diagrams

![Bar chart of grid column counts stepping up from one column on narrow viewports to four columns on wide viewports.](./assets/diagrams/media-queries-and-container-queries-picture-1.svg)

## Connections

- **Interactive lesson:** [Media and container queries on Quarry School](https://quarry.school/courses/html-and-css/responsive-design-and-polish/media-queries-and-container-queries/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/responsive-design-and-polish/media-queries-and-container-queries.md)
- **Next in unit:** [Dark mode, motion and keyframes](./dark-mode-transforms-transitions-and-keyframes.md)
- **Builds on:** [Document structure and landmarks](../../html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks.md) — Relying on the viewport meta tag in head so mobile browsers report true CSS pixel widths
- **Builds on:** [CSS Grid tracks and auto-fit](../../html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit.md) — Updating CSS Grid column tracks across mobile-first media and container breakpoints
- **Comes back in:** [Dark mode, motion and keyframes](../../html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes.md) — Applying @media query syntax to user-preference features like prefers-color-scheme and prefers-reduced-motion
