---
id: 43f505b3-28fb-554b-9994-b04c8f75f03f
slug: declarative-ui-and-jsx-rules
title: Declarative UI and JSX rules
summary: 'React models a user interface as a pure function of its current data: instead of imperatively
  mutating DOM nodes step by step with `document.createElement` and `.appendChild`, you declare what the
  tree should look like...'
extractiveSummary: 'React models a user interface as a pure function of its current data: instead of imperatively
  mutating DOM nodes step by step with `document.createElement` and `.appendChild`, you declare what the
  tree should look like...'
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
  - javascript/dom-and-browser-events/querying-and-updating-the-dom-safely
  - html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/components-jsx-and-rendering/components-props-and-purity
  - react/components-jsx-and-rendering/styling-react-components
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Declarative UI and JSX rules

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Components, JSX, and rendering on [Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/declarative-ui-and-jsx-rules/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/declarative-ui-and-jsx-rules.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

React models a user interface as a pure function of its current data: instead of imperatively mutating DOM nodes step by step with `document.createElement` and `.appendChild`, you declare what the tree should look like for the current state, and React computes and commits the needed browser DOM updates.

## Core Rule

Treat JSX as a compiled JavaScript expression rather than raw HTML: ensure each returned expression resolves to one root value, keep statements outside JSX, follow React DOM property naming rather than raw HTML attribute syntax, and pass a JavaScript expression inside ordinary JSX value interpolation braces (JSX also permits comment-only braces in children and spread attributes such as `{...props}`).

## Key Steps

1. Choose a semantic wrapper element (`<section>`, `<ul>`) when sibling tags belong inside a container DOM node, or a Fragment (`<>...</>`) when returning sibling elements without adding an extra DOM wrapper.
2. Compute multi-line control flow (`if`, `for`, or helper variables) above `return (...)`, then place only the resulting value expression inside `{ ... }` in JSX.

## Watch Out

Writing `class="card"` instead of `className="card"` triggers a React warning in development and fails to apply the expected DOM property in strict tooling. Wrapping curly braces in quotes (`title="{name}"`) turns the expression into the literal string `{name}` instead of reading the `name` variable.

## Diagrams

![Flowchart from left to right: JSX Markup compiles to JS Element Calls, which evaluate to React Elements that React reconciles and commits into DOM Changes.](./assets/diagrams/declarative-ui-and-jsx-rules-picture-1.svg)

## Connections

- **Interactive lesson:** [Declarative UI and JSX rules on Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/declarative-ui-and-jsx-rules/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/declarative-ui-and-jsx-rules.md)
- **Next in unit:** [Components, props, and purity](./components-props-and-purity.md)
- **Builds on:** [Querying and updating the DOM](../../javascript/dom-and-browser-events/querying-and-updating-the-dom-safely.md) — Contrasting imperative DOM creation with React's declarative element tree and safe text escaping
- **Builds on:** [Document structure and landmarks](../../html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks.md) — Choosing semantic HTML container elements like section and ul inside JSX
- **Comes back in:** [Components, props, and purity](../../react/components-jsx-and-rendering/components-props-and-purity.md) — Distinguishing capitalized component tags from lowercase host JSX elements
- **Comes back in:** [Styling React components](../../react/components-jsx-and-rendering/styling-react-components.md) — Passing className and camelCase inline style objects on JSX host elements
