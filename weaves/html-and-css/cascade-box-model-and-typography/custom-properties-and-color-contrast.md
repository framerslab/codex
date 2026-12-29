---
id: db223eb8-f510-5319-befb-ea3f10081a17
slug: custom-properties-and-color-contrast
title: Custom properties and contrast
summary: CSS custom properties store reusable values such as colors and spacing as inherited variables
  prefixed with two hyphens and read through var().
extractiveSummary: CSS custom properties store reusable values such as colors and spacing as inherited
  variables prefixed with two hyphens and read through var().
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
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units
  - html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow
  - html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes
  - react/components-jsx-and-rendering/styling-react-components
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Custom properties and contrast

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Cascade, box model and typography on [Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

CSS custom properties store reusable values such as colors and spacing as inherited variables prefixed with two hyphens and read through var(). Semantic color tokens hold the foreground and surface pairs checked against WCAG 2.2 contrast ratios (at least 4.5:1 for normal text and 3:1 for large text and UI boundaries).

## Core Rule

Define semantic tokens with --name on :root, consume them via var(--name, fallback), remember that custom properties are case-sensitive and inherited, and verify at least 4.5:1 contrast for normal text and 3:1 for large text and UI controls.

## Key Steps

1. Declare palette and semantic surface/ink custom properties inside :root at the top of your stylesheet.
2. Read tokens with var(--ink) and supply a fallback like var(--accent, #164b35) where a token may be optional.
3. Override tokens on a scoped class (such as .callout) rather than duplicating every component rule.
4. Inspect computed foreground and background pairs in browser DevTools contrast checker to confirm 4.5:1 or higher for body text.

## Watch Out

Do not confuse CSS custom properties with build-time preprocessor variables: because var() resolves at computed-value time in the browser, an invalid value like color: var(--spacing-md) (where --spacing-md is 16px) does not fall back to an earlier color declaration in the same rule; instead the property becomes unset (inherited or initial).

## Diagrams

![Bar chart showing Large AA 3, Text AA 4.5, Text AAA 7, and Dark ink 17.0 with a solid horizontal rule at 4.5.](./assets/diagrams/custom-properties-and-color-contrast-picture-1.svg)

## Connections

- **Interactive lesson:** [Custom properties and contrast on Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast.md)
- **Previous in unit:** [Selectors, cascade and DevTools](./selectors-specificity-and-devtools.md)
- **Next in unit:** [Box model sizing and CSS units](./box-model-sizing-and-units.md)
- **Builds on:** [Selectors, cascade and DevTools](../../html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools.md) — Inheriting and overriding custom property values through the CSS cascade
- **Comes back in:** [Box model sizing and CSS units](../../html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units.md) — Storing reusable rem spacing tokens in CSS custom properties
- **Comes back in:** [Typography, surfaces and overflow](../../html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow.md) — Maintaining at least 4.5:1 foreground-to-surface contrast with semantic color tokens
- **Comes back in:** [Dark mode, motion and keyframes](../../html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes.md) — Swapping semantic custom properties on :root for dark mode while preserving 4.5:1 contrast
- **Comes back in:** [Styling React components](../../react/components-jsx-and-rendering/styling-react-components.md) — Passing dynamic measurements through CSS custom properties without losing CSS pseudo-states
