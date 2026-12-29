---
id: dafce4f6-f3fa-593b-a0b2-c99a3f3c6479
slug: typography-surfaces-borders-and-overflow
title: Typography, surfaces and overflow
summary: CSS typography declarations configure a fallback font stack, unitless line-height, a line measure
  bounded in ch units (such as 60ch to 70ch), and rem font sizing.
extractiveSummary: CSS typography declarations configure a fallback font stack, unitless line-height,
  a line measure bounded in ch units (such as 60ch to 70ch), and rem font sizing.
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
  - html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units
  - html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Typography, surfaces and overflow

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Cascade, box model and typography on [Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

CSS typography declarations configure a fallback font stack, unitless line-height, a line measure bounded in ch units (such as 60ch to 70ch), and rem font sizing. Surface properties combine background, border, border-radius, box-shadow, explicit overflow behavior, and object-fit image framing.

## Core Rule

Use a fallback font stack, unitless line-height (around 1.5 for body), a 60ch to 70ch prose max-width, overflow: auto or wrap instead of silent clipping, and aspect-ratio with object-fit: cover to frame responsive images without stretching.

## Key Steps

1. Set body font-family with a generic fallback, body font-size in rem (such as 1.125rem), and unitless line-height: 1.6.
2. Limit prose column width with max-width: 65ch and allow long unbroken strings to wrap with overflow-wrap: break-word.
3. Style cards with background, 1px border, border-radius, and subtle box-shadow using your custom property tokens.
4. Frame cropped images with width: 100%, height: auto, aspect-ratio: 16 / 9, and object-fit: cover so aspect-ratio computes the height cleanly even when HTML width and height attributes are set.

## Watch Out

Using a viewport-only clamp middle value without a rem component (such as font-size: 4vw alone) can prevent visitors from zooming text with browser controls, violating WCAG 2.2 Resize Text. Include a rem term like clamp(1.5rem, 2vw + 1rem, 2.5rem) and test at 200% browser zoom to verify text grows cleanly without clipping.

## Diagrams

![Bar chart showing Small 14px, Body 18px, Lead 22px, H2 28px, and H1 40px with a solid horizontal line at 18px.](./assets/diagrams/typography-surfaces-borders-and-overflow-picture-1.svg)

## Connections

- **Interactive lesson:** [Typography, surfaces and overflow on Quarry School](https://quarry.school/courses/html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/cascade-box-model-and-typography/typography-surfaces-borders-and-overflow.md)
- **Previous in unit:** [Box model sizing and CSS units](./box-model-sizing-and-units.md)
- **Builds on:** [Box model sizing and CSS units](../../html-and-css/cascade-box-model-and-typography/box-model-sizing-and-units.md) — Sizing type in rem and bounding prose columns in ch relative units
- **Builds on:** [Custom properties and contrast](../../html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast.md) — Maintaining at least 4.5:1 foreground-to-surface contrast with semantic color tokens
- **Comes back in:** [Positioning and stacking contexts](../../html-and-css/modern-layout-with-flexbox-and-grid/positioning-sticky-and-stacking-contexts.md) — Using overflow: clip rather than overflow: hidden so ancestor clipping does not break sticky headers
