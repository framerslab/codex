---
id: 35bca35f-a60e-5950-bc18-05c5a46561a0
slug: conditional-ui-lists-and-keys
title: Conditional UI, lists, and keys
summary: 'Components vary their output based on props and state using standard JavaScript control flow:
  early `if` returns for empty or loading states, ternary expressions (`isOpen ?'
extractiveSummary: 'Components vary their output based on props and state using standard JavaScript control
  flow: early `if` returns for empty or loading states, ternary expressions (`isOpen ?'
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
  - react/components-jsx-and-rendering/components-props-and-purity
  - javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce
  - javascript/values-functions-and-scope/control-flow-and-iteration
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/components-jsx-and-rendering/styling-react-components
  - react/state-events-and-forms/lifting-state-and-derived-values
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Conditional UI, lists, and keys

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → Components, JSX, and rendering on [Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/conditional-ui-lists-and-keys/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/conditional-ui-lists-and-keys.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Components vary their output based on props and state using standard JavaScript control flow: early `if` returns for empty or loading states, ternary expressions (`isOpen ? <Menu /> : null`) for two-branch choices, and logical `&&` (`hasError && <Alert />`) for optional elements. React renders nothing for `false`, `null`, `undefined`, and `true`, while numbers like `0` do render as visible text.

## Core Rule

Use a boolean condition on the left side of `&&` (`items.length > 0 && ...`), so a true condition renders the right-hand expression and a false condition renders nothing; assign every mapped element in a dynamic or stateful list a stable unique `key` from the data itself, and never generate keys with `Math.random()` during render.

## Key Steps

1. Use early `if` returns before the main JSX for empty, loading, or guard states.
2. Write `count > 0 && <Badge count={count} />` instead of `count && <Badge />` because JavaScript `&&` returns a falsy `0` and React renders numeric `0` as visible text.
3. Avoid array index keys on lists that reorder, filter, insert, or hold item state; index keys are only viable when a list is static and its items never move or keep local state.

## Watch Out

Using a non-unique data field (such as `item.status` or `item.category`) as `key` produces duplicate keys among sibling elements, causing React to collide and mismatch rows during reconciliation. Keys must be unique among siblings in the same list (though separate lists may reuse the same IDs).

## Diagrams

![Three-column table comparing early if returns, ternary expressions, and boolean && across what React renders and when to use each pattern.](./assets/diagrams/conditional-ui-lists-and-keys-picture-1.svg)

## Connections

- **Interactive lesson:** [Conditional UI, lists, and keys on Quarry School](https://quarry.school/courses/react/components-jsx-and-rendering/conditional-ui-lists-and-keys/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/components-jsx-and-rendering/conditional-ui-lists-and-keys.md)
- **Previous in unit:** [Components, props, and purity](./components-props-and-purity.md)
- **Next in unit:** [Styling React components](./styling-react-components.md)
- **Builds on:** [Components, props, and purity](../../react/components-jsx-and-rendering/components-props-and-purity.md) — Passing props cleanly into mapped child components without leaking key into props
- **Builds on:** [Transforming arrays with map and reduce](../../javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce.md) — Filtering and mapping arrays of data records into arrays of rendered JSX elements
- **Builds on:** [Control flow and loops](../../javascript/values-functions-and-scope/control-flow-and-iteration.md) — Using early returns, ternaries, and short-circuiting logical && safely for conditional UI
- **Comes back in:** [Lifting state and derived values](../../react/state-events-and-forms/lifting-state-and-derived-values.md) — Changing a child component's key to unmount and reset its internal state cleanly
