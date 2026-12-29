---
id: 70e7a840-ef38-5583-b164-eac96e624175
slug: querying-and-updating-the-dom-safely
title: Querying and updating the DOM
summary: The Document Object Model (DOM) represents an HTML page as a live tree of element and text nodes
  that JavaScript inspects and updates.
extractiveSummary: The Document Object Model (DOM) represents an HTML page as a live tree of element and
  text nodes that JavaScript inspects and updates.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - javascript
  - dom-and-browser-events
tags:
- computing
- distilled-summary
- dom-and-browser-events
- javascript
- quarry-school
relationships:
  prerequisites: &id001
  - javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce
  requires: *id001
  references: []
  seeAlso:
  - javascript/dom-and-browser-events/events-bubbling-and-delegation
  - react/components-jsx-and-rendering/declarative-ui-and-jsx-rules
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Querying and updating the DOM

> **Distilled Summary** — Part of [JavaScript Programming](https://quarry.school/courses/javascript/) → DOM and browser events on [Quarry School](https://quarry.school/courses/javascript/dom-and-browser-events/querying-and-updating-the-dom-safely/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/dom-and-browser-events/querying-and-updating-the-dom-safely.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

The Document Object Model (DOM) represents an HTML page as a live tree of element and text nodes that JavaScript inspects and updates. Scripts locate nodes with `querySelector` and `querySelectorAll`, build elements with `document.createElement`, and assign untrusted strings to `textContent` rather than `innerHTML` because `textContent` inserts characters as literal text rather than parsing HTML markup or script tags (cross-site scripting, XSS).

## Core Rule

Use `textContent` (never `innerHTML`) for any untrusted or dynamic string, build structure with `document.createElement` and `.append(...)`, and load external classic DOM scripts with `defer` (module scripts defer by default, and `defer` has no effect on inline classic scripts) so queried elements exist after HTML parsing.

## Key Steps

1. Load external classic page scripts with `defer` (module scripts defer by default, and `defer` has no effect on inline classic scripts) so DOM queries run after HTML parsing finishes.
2. Locate elements with `document.querySelector(".list")` and guard against `null` when an element may be absent.
3. Create new elements via `const li = document.createElement("li")`, set `li.textContent = rawText`, and add classes via `li.classList.add("item")`.
4. Attach multiple nodes in one insertion with `parent.append(...)` or by grouping them into a `DocumentFragment` first.

## Watch Out

Placing a classic script without `defer` or `async` in the document head pauses HTML parsing and runs before body elements exist, causing `document.querySelector(...)` to return `null` (and an `async` head script can also run before body elements exist if its download finishes early). Another common mistake is concatenating user input into `el.innerHTML = "<li>" + name + "</li>"`, which parses markup whenever `name` contains HTML tags.

## Diagrams

![Tree diagram rooted at document, descending through html and body to main, then branching into h1 Tasks and ul.list with child nodes li Read and li Test.](./assets/diagrams/querying-and-updating-the-dom-safely-picture-1.svg)

## Connections

- **Interactive lesson:** [Querying and updating the DOM on Quarry School](https://quarry.school/courses/javascript/dom-and-browser-events/querying-and-updating-the-dom-safely/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/javascript/dom-and-browser-events/querying-and-updating-the-dom-safely.md)
- **Next in unit:** [Events, bubbling, and delegation](./events-bubbling-and-delegation.md)
- **Builds on:** [Transforming arrays with map and reduce](../../javascript/objects-arrays-and-prototypes/array-transformations-map-filter-reduce.md) — Converting an iterable node collection to an array for map or filter
- **Comes back in:** [Events, bubbling, and delegation](../../javascript/dom-and-browser-events/events-bubbling-and-delegation.md) — Matching elements in the DOM tree with CSS selectors
- **Comes back in:** [Declarative UI and JSX rules](../../react/components-jsx-and-rendering/declarative-ui-and-jsx-rules.md) — Contrasting imperative DOM creation with React's declarative element tree and safe text escaping
