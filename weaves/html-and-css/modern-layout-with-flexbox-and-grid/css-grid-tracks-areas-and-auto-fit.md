---
id: 6e795a2d-f9cf-5757-afec-a46576129e8b
slug: css-grid-tracks-areas-and-auto-fit
title: CSS Grid tracks and auto-fit
summary: CSS Grid is a two-dimensional layout system that defines explicit rows and columns on a container
  so child items align across both axes at once.
extractiveSummary: CSS Grid is a two-dimensional layout system that defines explicit rows and columns
  on a container so child items align across both axes at once.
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
  - html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts
  - html-and-css/responsive-design-and-polish/media-queries-and-container-queries
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# CSS Grid tracks and auto-fit

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Modern layout with Flexbox and Grid on [Quarry School](https://quarry.school/courses/html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

CSS Grid is a two-dimensional layout system that defines explicit rows and columns on a container so child items align across both axes at once. Track sizing with fr units, gap, named grid-template-areas, and repeat(auto-fit, minmax()) defines page shells and multi-column card grids directly on the container.

## Core Rule

Use display: grid for two-dimensional layouts; allocate leftover space with fr after fixed tracks and gap, map page shells with grid-template-areas, and write repeat(auto-fit, minmax(min(100%, 16rem), 1fr)) so each track's minimum clamps to 100% on containers narrower than 16rem.

## Key Steps

1. Set display: grid and gap on the container, then define columns with grid-template-columns.
2. Mix fixed sidebar tracks and flexible fr tracks (such as 180px 1fr 2fr) and verify track math in DevTools' Grid overlay inspector.
3. For named page shells, declare grid-template-areas on the container and assign each child with grid-area.
4. For fluid card galleries, write repeat(auto-fit, minmax(min(100%, 16rem), 1fr)) so the minimum track size clamps to 100% when the container is narrower than 16rem.

## Watch Out

Writing repeat(auto-fit, minmax(340px, 1fr)) causes immediate horizontal overflow on a 320px phone because 340px is wider than the viewport. Wrap the minimum inside min(100%, 340px) so the track shrinks to 100% on narrower screens. Also note that 1fr means minmax(auto, 1fr), so a wide unbreakable element can stretch a 1fr column unless you write minmax(0, 1fr).

## Diagrams

![Bar chart showing column widths: Fixed 180px, 1fr 240px, and 2fr 480px.](./assets/diagrams/css-grid-tracks-areas-and-auto-fit-picture-1.svg)

## Connections

- **Interactive lesson:** [CSS Grid tracks and auto-fit on Quarry School](https://quarry.school/courses/html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit.md)
- **Previous in unit:** [Flexbox axes, wrap and alignment](./flexbox-axes-wrapping-and-alignment.md)
- **Next in unit:** [Positioning and stacking contexts](./positioning-sticky-and-stacking-contexts.md)
- **Builds on:** [Flexbox axes, wrap and alignment](../../html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment.md) — Choosing between one-dimensional Flexbox rows and two-dimensional CSS Grid tracks
- **Comes back in:** [Positioning and stacking contexts](../../html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts.md) — Using Flexbox or Grid for macro structure and reserving positioning for overlays
- **Comes back in:** [Media and container queries](../../html-and-css/responsive-design-and-polish/media-queries-and-container-queries.md) — Updating CSS Grid column tracks across mobile-first media and container breakpoints
