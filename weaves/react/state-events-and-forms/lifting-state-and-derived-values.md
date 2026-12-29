---
id: 07f1c06b-2226-5a3c-b427-b47524aadc93
slug: lifting-state-and-derived-values
title: Lifting state and derived values
summary: When two sibling components need to stay synchronized, such as a search input and a filtered
  results table or two accordion panels where only one stays open at a time, remove the independent state
  from both children...
extractiveSummary: When two sibling components need to stay synchronized, such as a search input and a
  filtered results table or two accordion panels where only one stays open at a time, remove the independent
  state from both children...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - react
  - state-events-and-forms
tags:
- computing
- distilled-summary
- quarry-school
- react
- state-events-and-forms
relationships:
  prerequisites: &id001
  - react/state-events-and-forms/controlled-and-uncontrolled-forms
  - react/components-jsx-and-rendering/conditional-ui-lists-and-keys
  requires: *id001
  references:
  - html-and-css
  - javascript
  seeAlso:
  - react/reducers-context-and-effects/useeffect-deps-and-cleanup
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Lifting state and derived values

> **Distilled Summary** — Part of [React Web Interfaces](https://quarry.school/courses/react/) → State, events, and forms on [Quarry School](https://quarry.school/courses/react/state-events-and-forms/lifting-state-and-derived-values/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/lifting-state-and-derived-values.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

When two sibling components need to stay synchronized, such as a search input and a filtered results table or two accordion panels where only one stays open at a time, remove the independent state from both children and lift a single source of truth into their closest common parent. The parent passes the state down as props and passes event callbacks down so children can request changes upward.

## Core Rule

Lift shared state to the lowest common ancestor, compute derived values during render instead of duplicating them in `useState`, store IDs instead of copied objects, and reset a subtree with `key` when switching entities.

## Key Steps

1. Identify the minimal independent pieces of state that cannot be computed from anything else.
2. Move state needed by siblings into their closest shared parent and pass `value` + `onChange` props down.
3. Derive filtered lists, totals, counts, and formatted strings with plain `const` expressions inside the render body.
4. Store `selectedId` in state and derive `const selected = items.find((x) => x.id === selectedId)` so edits to `items` appear immediately.

## Watch Out

Copying a prop into state (`const [draft, setDraft] = useState(props.initialTitle)`) ignores all future changes to `props.initialTitle` because `useState` uses its argument only on the initial mount. Either derive from the prop directly, lift the draft up, or pass a changing `key={doc.id}` to remount the editor cleanly for a new document.

## Diagrams

![Diagram showing CatalogPage owning query state, with a down arrow labeled props: query to SearchBar, a return arrow labeled callback up to CatalogPage, and a down arrow labeled derived list to ProductGrid.](./assets/diagrams/lifting-state-and-derived-values-picture-1.svg)

## Connections

- **Interactive lesson:** [Lifting state and derived values on Quarry School](https://quarry.school/courses/react/state-events-and-forms/lifting-state-and-derived-values/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/react/state-events-and-forms/lifting-state-and-derived-values.md)
- **Previous in unit:** [Controlled and uncontrolled forms](./controlled-and-uncontrolled-forms.md)
- **Builds on:** [Controlled and uncontrolled forms](../../react/state-events-and-forms/controlled-and-uncontrolled-forms.md) — Passing value and onChange callbacks from a shared parent into controlled child inputs
- **Builds on:** [Conditional UI, lists, and keys](../../react/components-jsx-and-rendering/conditional-ui-lists-and-keys.md) — Changing a child component's key to unmount and reset its internal state cleanly
- **Comes back in:** [useEffect deps and cleanup](../../react/reducers-context-and-effects/useeffect-deps-and-cleanup.md) — Computing derived values during render instead of synchronizing them via useEffect
