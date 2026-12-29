---
id: 040de5b7-d6aa-51ff-b53e-c7e2cb3645a1
slug: positioning-sticky-and-stacking-contexts
title: Positioning and stacking contexts
summary: CSS positioning offsets individual elements from normal document flow, pins them to a scroll
  container, or anchors them to the viewport using relative, absolute, fixed, and sticky modes.
extractiveSummary: CSS positioning offsets individual elements from normal document flow, pins them to
  a scroll container, or anchors them to the viewport using relative, absolute, fixed, and sticky modes.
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
  - html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow
  - html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Positioning and stacking contexts

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Modern layout with Flexbox and Grid on [Quarry School](https://quarry.school/courses/html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

CSS positioning offsets individual elements from normal document flow, pins them to a scroll container, or anchors them to the viewport using relative, absolute, fixed, and sticky modes. When positioned boxes overlap, paint order is governed by stacking contexts and z-index rather than raw z-index integers alone.

## Core Rule

Anchor absolute elements to a position: relative parent, give sticky elements an inset on the sticky axis (such as top: 0) and check which ancestor supplies the scrollport because an overflow: hidden ancestor creates a scroll container that traps sticky positioning during page scrolling, isolate component layers with isolation: isolate, and remember that stacking levels compare within a shared stacking context (elements need not be DOM siblings).

## Key Steps

1. Keep static flow by default; add position: relative on a card when placing an absolute badge inside its corner.
2. For sticky headers, set position: sticky; top: 0; z-index: 10; and verify no ancestor sets overflow: hidden or auto between the header and the scroll container.
3. When adding sticky headers, set scroll-margin-top on each fragment target element that carries an id (such as section[id] or an anchored heading) so scrolling to a #section fragment stops below the sticky bar.
4. Use isolation: isolate on self-contained widgets and keep a small shared set of z-index tokens rather than arbitrary huge numbers.

## Watch Out

Adding transform: translateY(0) or opacity: 0.99 to a parent card creates a new stacking context, and transform also turns that parent into the containing block for position: fixed descendants, causing high z-index tooltips to paint behind sibling headers or fixed modals inside a transformed card to misalign. Keep global overlays outside transformed or isolated cards.

## Diagrams

![Tree from Root context to Card z 1 and Sticky nav z 10; Card z 1 points to child Tooltip z 999.](./assets/diagrams/positioning-sticky-and-stacking-contexts-picture-1.svg)

## Connections

- **Interactive lesson:** [Positioning and stacking contexts on Quarry School](https://quarry.school/courses/html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts.md)
- **Previous in unit:** [CSS Grid tracks and auto-fit](./css-grid-tracks-areas-and-auto-fit.md)
- **Builds on:** [Typography, surfaces and overflow](../../html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow.md) — Using overflow: clip rather than overflow: hidden so ancestor clipping does not break sticky headers
- **Builds on:** [CSS Grid tracks and auto-fit](../../html-and-css/modern-layout-with-flexbox-and-grid/css-grid-tracks-areas-and-auto-fit.md) — Using Flexbox or Grid for macro structure and reserving positioning for overlays
