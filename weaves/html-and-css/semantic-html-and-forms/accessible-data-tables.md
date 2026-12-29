---
id: c1422e35-8604-597d-9cd9-d78bdf6bb78d
slug: accessible-data-tables
title: Accessible HTML data tables
summary: An HTML data table organizes two-dimensional records into rows and columns so browsers and screen
  readers can pair every value with its headers.
extractiveSummary: An HTML data table organizes two-dimensional records into rows and columns so browsers
  and screen readers can pair every value with its headers.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - html-and-css
  - semantic-html-and-forms
tags:
- computing
- distilled-summary
- html-and-css
- quarry-school
- semantic-html-and-forms
relationships:
  prerequisites: &id001
  - html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Accessible HTML data tables

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Semantic HTML and forms on [Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/accessible-data-tables/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/accessible-data-tables.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An HTML data table organizes two-dimensional records into rows and columns so browsers and screen readers can pair every value with its headers. Combining table, caption, thead, tbody, and th elements carrying explicit scope attributes connects each td cell to its column and row titles, while a scrollable wrapper keeps wide tables usable on small screens.

## Core Rule

Give every data table a caption, split header and data rows with thead and tbody, mark headers in simple tables with th plus scope="col" or scope="row" (complex tables may need explicit headers and id associations), and wrap wide tables in a focusable horizontally scrolling container.

## Key Steps

1. Confirm the data is genuinely two-dimensional before choosing table instead of a list.
2. Add a caption element as the very first child inside table to name what the table compares.
3. Place column headers in thead using th scope col, and place data rows in tbody with th scope row on each row's leading label cell.
4. Wrap wide tables in a container with overflow-x auto, tabindex 0, role region, and aria-labelledby linked to the caption id so keyboard users can scroll horizontally.

## Watch Out

Using bold td cells for the top row looks like a table header visually, yet screen readers treat every cell as plain unlabeled data. Never use HTML tables to arrange page columns either; CSS Flexbox and Grid handle layout without tricking assistive technology into reading a sidebar as row 1, column 1.

## Diagrams

![Tree from table to caption, thead, and tbody; thead points to tr then th scope col, and tbody points to tr then th scope row plus td.](./assets/diagrams/accessible-data-tables-picture-1.svg)

## Connections

- **Interactive lesson:** [Accessible HTML data tables on Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/accessible-data-tables/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/accessible-data-tables.md)
- **Previous in unit:** [Links, lists and image alt text](./links-lists-and-images-with-alt-text.md)
- **Next in unit:** [Embedded media, captions and SVG](./embedded-media-captions-and-svg.md)
- **Builds on:** [Links, lists and image alt text](../../html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text.md) — Choosing a list for one-dimensional items and a table only for two-dimensional records
