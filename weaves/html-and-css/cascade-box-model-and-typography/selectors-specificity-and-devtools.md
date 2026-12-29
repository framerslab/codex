---
id: 2c8e2d53-61a0-5890-bc5d-0ba02b2fdff5
slug: selectors-specificity-and-devtools
title: Selectors, cascade and DevTools
summary: CSS selectors target elements in the DOM by tag name, class, ID, attribute, or state, and the
  cascade resolves conflicts by origin and context, element-attached inline styles, @layer order, specificity,
  @scope...
extractiveSummary: CSS selectors target elements in the DOM by tag name, class, ID, attribute, or state,
  and the cascade resolves conflicts by origin and context, element-attached inline styles, @layer order,
  specificity, @scope...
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
  - html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast
  - html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units
  - react/components-jsx-and-rendering/styling-react-components
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Selectors, cascade and DevTools

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Cascade, box model and typography on [Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

CSS selectors target elements in the DOM by tag name, class, ID, attribute, or state, and the cascade resolves conflicts by origin and context, element-attached inline styles, @layer order, specificity, @scope proximity, and source order. Browser DevTools lists every matching rule, struck-through override, and computed style for the selected element.

## Core Rule

Compare conflicting normal declarations by origin and context, then element-attached styles, then @layer order, then specificity tuple (IDs, classes/attributes/pseudo-classes, types), then @scope proximity, and finally source order; keep selectors low-specificity using classes and @layer instead of inline styles, IDs, or !important.

## Key Steps

1. Declare cascade layers in priority order at the top of your stylesheet, such as @layer base, components, utilities;.
2. Prefer single class selectors like .btn and state pseudo-classes like .btn:focus-visible over deeply nested or ID selectors.
3. Compute specificity as (a, b, c): count ID selectors in a, classes/attributes/pseudo-classes in b, and element types/pseudo-elements in c; universal * and :where() add (0, 0, 0).
4. Open browser DevTools Elements/Inspector, check the Styles pane for struck-through overrides or invalid syntax icons, and confirm the winning value in the Computed pane.

## Watch Out

Specificity columns never carry over like base-10 arithmetic: eleven classes (0, 11, 0) still lose to one ID (1, 0, 0) within the same layer. Also watch out for :is() versus :where(): :is() takes the highest specificity of its arguments, whereas :where() always contributes (0, 0, 0).

## Diagrams

![Flowchart from Origin plus context to Element-attached styles, @layer order, Specificity a,b,c, @scope proximity, Source order, and Cascaded value.](./assets/diagrams/selectors-specificity-and-devtools-picture-1.svg)

## Connections

- **Interactive lesson:** [Selectors, cascade and DevTools on Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools.md)
- **Next in unit:** [Custom properties and contrast](./custom-properties-and-color-contrast.md)
- **Builds on:** [Document structure and landmarks](../../html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks.md) — Targeting nested elements inside the HTML document tree built by the parser
- **Comes back in:** [Custom properties and contrast](../../html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast.md) — Inheriting and overriding custom property values through the CSS cascade
- **Comes back in:** [Box model sizing and CSS units](../../html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units.md) — Applying a low-specificity reset selector across elements and pseudo-elements
- **Comes back in:** [Styling React components](../../react/components-jsx-and-rendering/styling-react-components.md) — Preventing global CSS cascade collisions with build-time scoped CSS Modules
