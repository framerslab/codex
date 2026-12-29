---
id: df050b9d-d52d-5ae8-a56a-c8249ad27f6e
slug: flexbox-axes-wrapping-and-alignment
title: Flexbox axes, wrap and alignment
summary: CSS Flexbox is a one-dimensional layout model that distributes space and aligns items along a
  main axis and a perpendicular cross axis.
extractiveSummary: CSS Flexbox is a one-dimensional layout model that distributes space and aligns items
  along a main axis and a perpendicular cross axis.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - html-and-css
  - modern-layout-with-flexbox-and-grid
tags:
- computing
- distilled-summary
- html-and-css
- modern-layout-with-flexbox-and-grid
- quarry-school
relationships:
  prerequisites: &id001
  - html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Flexbox axes, wrap and alignment

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Modern layout with Flexbox and Grid on [Quarry School](https://quarry.school/courses/html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

CSS Flexbox is a one-dimensional layout model that distributes space and aligns items along a main axis and a perpendicular cross axis. Setting display: flex on a parent activates flex-direction, flex-wrap, gap, justify-content, align-items, and per-item flex sizing to lay out navigation bars, toolbars, and cards from their content and container dimensions.

## Core Rule

Use display: flex for one-dimensional rows or columns; align along the main axis with justify-content, align along the cross axis with align-items, separate items with gap, and set flex-wrap: wrap when items should break onto new lines when a single line is too narrow (items can still shrink or overflow if a line cannot fit an item's minimum size).

## Key Steps

1. Set display: flex on the parent container and confirm its flex-direction (row by default, or column for vertical stacks).
2. Add gap in rem to separate adjacent items without first-child or last-child margin rules.
3. Align items along the main axis with justify-content (such as space-between or flex-start) and along the cross axis with align-items (such as center).
4. For multi-line lists, add flex-wrap: wrap, flex: 1 1 14rem (or flex: 0 0 auto on fixed controls), and min-width: 0 on text children so items wrap onto new lines and shrink below their intrinsic content width; for a single-row navigation list inside a flex header, set min-width: 0 on the nav flex item and keep flex-wrap: nowrap with overflow-x: auto and white-space: nowrap on links.

## Watch Out

Flex items default to min-width: auto (their intrinsic minimum content size), so a flex child containing a long URL or code block can push past the container width and cause horizontal overflow even when flex-shrink is 1. Setting min-width: 0 overrides that automatic minimum so flex-shrink narrows the item to fit the row. Also do not use CSS order to rearrange focusable controls away from their DOM order, because Tab focus follows the HTML order rather than the visual order set by order.

## Diagrams

![Flowchart from display flex to Main axis and Cross axis; Main axis points to justify-content and Cross axis points to align-items.](./assets/diagrams/flexbox-axes-wrapping-and-alignment-picture-1.svg)

## Connections

- **Interactive lesson:** [Flexbox axes, wrap and alignment on Quarry School](https://quarry.school/courses/html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment.md)
- **Next in unit:** [CSS Grid tracks and auto-fit](./css-grid-tracks-areas-and-auto-fit.md)
- **Builds on:** [Box model sizing and CSS units](../../html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units.md) — Relying on border-box sizing so padding and borders stay inside flex-basis dimensions
- **Comes back in:** [CSS Grid tracks and auto-fit](../../html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit.md) — Choosing between one-dimensional Flexbox rows and two-dimensional CSS Grid tracks
