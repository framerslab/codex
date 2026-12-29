---
id: 16c06a0c-ec47-5236-92b8-ee1843ac4958
slug: styling-react-components
title: Styling React components
summary: 'React does not enforce one styling engine; instead, built-in DOM elements accept `className`
  for CSS classes and `style` for camelCase inline style objects (`style={{ backgroundColor: color, padding:
  12 }}`), while...'
extractiveSummary: 'React does not enforce one styling engine; instead, built-in DOM elements accept `className`
  for CSS classes and `style` for camelCase inline style objects (`style={{ backgroundColor: color, padding:
  12 }}`), while...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - components-jsx-and-rendering
tags:
- components-jsx-and-rendering
- computing
- distilled-summary
- quarry-school
- react
relationships:
  prerequisites: &id001
  - react/components-jsx-and-rendering/conditional-ui-lists-and-keys
  - react/components-jsx-and-rendering/declarative-ui-and-jsx-rules
  - html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools
  - html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Styling React components

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Components, JSX, and rendering on [Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/styling-react-components/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/styling-react-components.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

React does not enforce one styling engine; instead, built-in DOM elements accept `className` for CSS classes and `style` for camelCase inline style objects (`style={{ backgroundColor: color, padding: 12 }}`), while custom components decide whether to accept or forward those props to underlying elements (and Fragments accept neither). Choosing a styling strategy comes down to balancing selector scoping, dynamic state changes, and how styles are delivered to the browser.

## Core Rule

Use CSS Modules or utility classes for component styles and state variants, filter falsy entries when joining conditional `className` lists, and reserve inline `style` for dynamic measurements or CSS custom properties.

## Key Steps

1. Store component-specific rules in `*.module.css` and import them (`import styles from "./Alert.module.css"`).
2. Compose conditional classes with `[styles.btn, isPrimary && styles.primary, isDisabled && styles.disabled].filter(Boolean).join(" ")` (or a small helper like `classNames`).
3. Pass dynamic measurements into CSS via custom properties (`` style={{ "--progress": `${pct}%` }} ``) and read them with `var(--progress)` inside your CSS Module or stylesheet so pseudo-classes and transitions stay in CSS.
4. Treat numeric values in React's `style` object as `px` for length properties (`padding: 16` becomes `16px`), while unitless properties like `opacity` and `zIndex` remain bare numbers.

## Watch Out

Writing hyphenated CSS property names such as `style={{ "background-color": color }}` or passing a raw CSS string like `style="color: red"` fails React's inline style object contract; pass an object with camelCase property names (`style={{ backgroundColor: color }}`) and keep hyphens only on CSS custom properties like `"--progress"`.

## Diagrams

![Three-column table comparing CSS Modules (Locally scoped class names), Utility CSS (Typically global), Inline style (Inline DOM styles), and CSS-in-JS (typically scoped classes with runtime style injection, or extracted static CSS in some implementations) across Scoping and Style delivery, highlighting CSS Modules and Utility CSS as static CSS.](./assets/diagrams/styling-react-components-picture-1.svg)

## Connections

- **Interactive lesson:** [Styling React components on Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/styling-react-components/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/styling-react-components.md)
- **Previous in unit:** [Conditional UI, lists, and keys](./conditional-ui-lists-and-keys.md)
- **Builds on:** [Declarative UI and JSX rules](../../react/components-jsx-and-rendering/declarative-ui-and-jsx-rules.md) — Passing className and camelCase inline style objects on JSX host elements
- **Builds on:** [Selectors, cascade and DevTools](../../html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools.md) — Preventing global CSS cascade collisions with build-time scoped CSS Modules
- **Builds on:** [Custom properties and contrast](../../html-and-css/cascade-box-model-and-typography/custom-properties-and-color-contrast.md) — Passing dynamic measurements through CSS custom properties without losing CSS pseudo-states
