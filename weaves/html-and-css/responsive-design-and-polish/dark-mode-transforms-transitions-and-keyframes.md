---
id: 7591d48e-a91d-5ffe-9ef8-e1e1a6019f10
slug: dark-mode-transforms-transitions-and-keyframes
title: Dark mode, motion and keyframes
summary: CSS media features expose operating system preferences for color scheme and reduced motion.
extractiveSummary: CSS media features expose operating system preferences for color scheme and reduced
  motion.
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
  - html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast
  - html-and-css/responsive-design-and-polish/media-queries-and-container-queries
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Dark mode, motion and keyframes

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Responsive design and polish on [Quarry School](https://quarry.school/courses/html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

CSS media features expose operating system preferences for color scheme and reduced motion. Combine color-scheme and prefers-color-scheme with custom properties for dark mode, style :focus-visible outlines on interactive controls, animate transform and opacity with transition or @keyframes, and turn off motion under prefers-reduced-motion: reduce.

## Core Rule

Set color-scheme: light dark and override semantic tokens in prefers-color-scheme: dark, style visible :focus-visible outlines, animate transform and opacity via transition or @keyframes, and set transitions and animations to none under prefers-reduced-motion: reduce.

## Key Steps

1. Set color-scheme: light dark on :root and redefine --surface, --ink, --accent, and --focus inside @media (prefers-color-scheme: dark).
2. Style :focus-visible on links, buttons, and inputs with outline: 2px solid var(--focus); outline-offset: 2px; and never write outline: none without a visible replacement.
3. Transition transform and opacity explicitly (such as transition: transform 150ms ease, opacity 150ms ease;) rather than transition: all.
4. Override transitions, hover transforms, and @keyframes animations inside @media (prefers-reduced-motion: reduce) so those rules evaluate to none when the operating system requests reduced motion.

## Watch Out

Writing transition: all 300ms animates every changed property, including switching dark mode tokens, resizing columns, or applying a focus ring, and includes layout properties that trigger reflow. List exact properties such as transition: transform 150ms ease, opacity 150ms ease; and do not write :focus { outline: none; } without a visible focus indicator.

## Diagrams

![Flowchart from User prefs to Dark mode decision (Yes to Swap tokens) and Reduce decision (Yes to Skip motion).](./assets/diagrams/dark-mode-transforms-transitions-and-keyframes-picture-1.svg)

## Connections

- **Interactive lesson:** [Dark mode, motion and keyframes on Quarry School](https://quarry.school/courses/html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/responsive-design-and-polish/dark-mode-transforms-transitions-and-keyframes.md)
- **Previous in unit:** [Media and container queries](./media-queries-and-container-queries.md)
- **Builds on:** [Custom properties and contrast](../../html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast.md) — Swapping semantic custom properties on :root for dark mode while preserving 4.5:1 contrast
- **Builds on:** [Media and container queries](../../html-and-css/responsive-design-and-polish/media-queries-and-container-queries.md) — Applying @media query syntax to user-preference features like prefers-color-scheme and prefers-reduced-motion
