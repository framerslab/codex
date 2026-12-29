---
id: ad5079f1-161e-50e8-98ba-9d694aecbcc5
slug: components-props-and-purity
title: Components, props, and purity
summary: A React component is an ordinary JavaScript function whose name starts with a capital letter
  so JSX distinguishes `<UserCard />` from a built-in lowercase HTML tag like `<div>`.
extractiveSummary: A React component is an ordinary JavaScript function whose name starts with a capital
  letter so JSX distinguishes `<UserCard />` from a built-in lowercase HTML tag like `<div>`.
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
  - react/components-jsx-and-rendering/declarative-ui-and-jsx-rules
  - javascript/objects-arrays-and-prototypes/objects-destructuring-and-references
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/components-jsx-and-rendering/conditional-ui-lists-and-keys
  - react/state-events-and-forms/events-and-usestate-snapshots
  - react/reducers-context-and-effects/context-api-and-prop-drilling
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Components, props, and purity

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Components, JSX, and rendering on [Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/components-props-and-purity/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/components-props-and-purity.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A React component is an ordinary JavaScript function whose name starts with a capital letter so JSX distinguishes `<UserCard />` from a built-in lowercase HTML tag like `<div>`. A parent configures a child by passing a single `props` object, usually destructured right in the parameter list (`function Badge({ label, tone = "info" })`) with JavaScript default values for omitted or `undefined` props.

## Core Rule

Check three boundaries when writing a component: use a capitalized JSX tag for a custom component so JSX compiles it as a component reference rather than a host tag string, pass caller-supplied layout through `children` or named JSX props, and keep render pure (render may read props and other inputs directly and mutate objects or arrays created during that render, but must never mutate existing props or outer variables).

## Key Steps

1. Name components in PascalCase (`ProfileCard`) and define each component at module top level, never nested inside another component's body.
2. Destructure props with defaults in the function signature (`function Avatar({ name, size = 40 })`).
3. Accept `children` in wrapper components (`Card`, `Dialog`, `Layout`) and place `{children}` in their returned JSX so callers pass arbitrary nested markup between the opening and closing tags.
4. Keep render calculations local: create fresh local arrays or objects inside the render function instead of mutating module-scope state or incoming props.

## Watch Out

Defining one component function inside another (`function Parent() { function Child() { ... } return <Child />; }`) creates a brand-new `Child` function identity on every render of `Parent`, forcing React to unmount and remount `Child` and wipe all of its internal state and DOM focus on every update. Always declare components at module scope.

## Diagrams

![Top-down component hierarchy: App passes title to Panel and user to ProfileCard; Panel renders StatusBadge through its children slot, and ProfileCard passes role to RoleTag.](./assets/diagrams/components-props-and-purity-picture-1.svg)

## Connections

- **Interactive lesson:** [Components, props, and purity on Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/components-props-and-purity/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/components-props-and-purity.md)
- **Previous in unit:** [Declarative UI and JSX rules](./declarative-ui-and-jsx-rules.md)
- **Next in unit:** [Conditional UI, lists, and keys](./conditional-ui-lists-and-keys.md)
- **Builds on:** [Declarative UI and JSX rules](../../react/components-jsx-and-rendering/declarative-ui-and-jsx-rules.md) — Distinguishing capitalized component tags from lowercase host JSX elements
- **Builds on:** [Objects, destructuring, and references](../../javascript/objects-arrays-and-prototypes/objects-destructuring-and-references.md) — Destructuring props objects with default values and avoiding input mutation
- **Comes back in:** [Conditional UI, lists, and keys](../../react/components-jsx-and-rendering/conditional-ui-lists-and-keys.md) — Passing props cleanly into mapped child components without leaking key into props
- **Comes back in:** [Events and useState snapshots](../../react/state-events-and-forms/events-and-usestate-snapshots.md) — Passing handler function references as props instead of invoking them during render
- **Comes back in:** [Context API and prop drilling](../../react/reducers-context-and-effects/context-api-and-prop-drilling.md) — Checking whether children composition removes prop drilling before introducing Context
