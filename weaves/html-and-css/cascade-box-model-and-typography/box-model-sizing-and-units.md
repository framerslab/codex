---
id: c6e12a28-7d05-5d55-b977-5b2e41f8c22d
slug: box-model-sizing-and-units
title: Box model sizing and CSS units
summary: Every rendered HTML element generates a rectangular box made of content, padding, border, and
  margin.
extractiveSummary: Every rendered HTML element generates a rectangular box made of content, padding, border,
  and margin.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - html-and-css
  - cascade-box-model-and-typography
tags:
- cascade-box-model-and-typography
- computing
- distilled-summary
- html-and-css
- quarry-school
relationships:
  prerequisites: &id001
  - html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools
  - html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow
  - html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Box model sizing and CSS units

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Cascade, box model and typography on [Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Every rendered HTML element generates a rectangular box made of content, padding, border, and margin. Switching box-sizing to border-box applies declared width and height to the border box (content plus padding and border, with the content size flooring at zero if padding and border exceed the declared size), and relative units such as rem, percentages, and viewport units compute lengths from the root font size, parent box, or viewport dimensions.

## Core Rule

Apply box-sizing: border-box across elements and pseudo-elements so specified width and height target the border box (when padding plus border exceeds the specified size, the content size floors at zero and the border box grows rather than bounding padding and border); use rem for scalable text and spacing, % or fr for container splits, and remember that eligible adjoining vertical margins collapse by adding the largest positive margin and the most negative margin, using zero for either when absent (so all-nonnegative margins collapse to the largest margin and all-negative margins collapse to the most negative margin).

## Key Steps

1. Add *, *::before, *::after { box-sizing: border-box; } inside your base CSS layer.
2. Set font sizes and spacing tokens in rem so lengths compute from the root html font size.
3. Use logical properties such as margin-block and padding-inline to map margins and padding to the active writing direction.
4. Inspect the Box Model diagram in DevTools to verify the computed content, padding, border, and margin dimensions in pixels.

## Watch Out

Nesting font-size in em compounds exponentially: a list item set to 1.2em inside a list set to 1.2em computes to 1.44 times the parent size, and three nested lists balloon to 1.728 times. Use rem for font sizes so every level reads from the single root html size, and reserve em for component padding that should track that element's own font size.

## Diagrams

![Grouped bar chart: content mode has Total 248px and Content 200px; border mode has Total 200px and Content 152px.](./assets/diagrams/box-model-sizing-and-units-picture-1.svg)

## Connections

- **Interactive lesson:** [Box model sizing and CSS units on Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units.md)
- **Previous in unit:** [Custom properties and contrast](./custom-properties-and-color-contrast.md)
- **Next in unit:** [Typography, surfaces and overflow](./typography-surfaces-borders-and-overflow.md)
- **Builds on:** [Selectors, cascade and DevTools](../../html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools.md) — Applying a low-specificity reset selector across elements and pseudo-elements
- **Builds on:** [Custom properties and contrast](../../html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast.md) — Storing reusable rem spacing tokens in CSS custom properties
- **Comes back in:** [Typography, surfaces and overflow](../../html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow.md) — Sizing type in rem and bounding prose columns in ch relative units
- **Comes back in:** [Flexbox axes, wrap and alignment](../../html-and-css/modern-layout-with-flexbox-and-grid/flexbox-axes-wrapping-and-alignment.md) — Relying on border-box sizing so padding and borders stay inside flex-basis dimensions
