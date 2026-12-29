---
id: 58a210bc-d97d-5204-81f6-4bb0da414e98
slug: document-structure-metadata-and-landmarks
title: Document structure and landmarks
summary: An HTML document is a tree of nested elements with a metadata head and a visible body divided
  into semantic landmarks.
extractiveSummary: An HTML document is a tree of nested elements with a metadata head and a visible body
  divided into semantic landmarks.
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
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text
  - html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools
  - html-and-css/responsive-design-and-polish/media-queries-and-container-queries
  - react/components-jsx-and-rendering/declarative-ui-and-jsx-rules
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Document structure and landmarks

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Semantic HTML and forms on [Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

An HTML document is a tree of nested elements with a metadata head and a visible body divided into semantic landmarks. The head configures character encoding, viewport scaling, page title, search description, and social share previews, while landmarks such as header, nav, main, and footer let browsers and screen readers map the page outline reliably.

## Core Rule

Start every page with the HTML5 doctype, set lang on html, declare charset UTF-8, title, viewport, and description in head, wrap primary content in one main landmark, and order headings h1 to h6 without skipping levels.

## Key Steps

1. Write the HTML5 doctype on line 1 and open the root html element with a valid lang attribute such as en.
2. Put meta charset utf-8 as the first element inside head, followed by meta viewport, a unique title, meta description, and Open Graph meta tags for sharing.
3. Structure body using header, nav (with a distinct aria-label when more than one nav appears), one main landmark, optional aside, and footer rather than unlabeled div containers.
4. Give the page one top-level h1 inside main, then nest h2 and h3 headings by outline level rather than font size.

## Watch Out

Choosing heading levels for their default browser font size (such as jumping from h1 straight to h4 because h4 looks smaller) breaks the document outline for assistive technology. Keep heading ranks sequential and control visual size with CSS instead. Likewise, omit the lang attribute and screen readers may pronounce the page in the wrong spoken language.

## Diagrams

![Flowchart from document to html lang en, branching left to head with meta and title and right to body, which branches to header plus nav, main plus h1, and footer.](./assets/diagrams/document-structure-metadata-and-landmarks-picture-1.svg)

## Connections

- **Interactive lesson:** [Document structure and landmarks on Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/document-structure-metadata-and-landmarks.md)
- **Next in unit:** [Links, lists and image alt text](./links-lists-and-images-with-alt-text.md)
- **Comes back in:** [Links, lists and image alt text](../../html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text.md) — Placing primary navigation links inside the nav semantic landmark
- **Comes back in:** [Selectors, cascade and DevTools](../../html-and-css/cascade-box-model-and-typography/selectors-specificity-and-devtools.md) — Targeting nested elements inside the HTML document tree built by the parser
- **Comes back in:** [Media and container queries](../../html-and-css/responsive-design-and-polish/media-queries-and-container-queries.md) — Relying on the viewport meta tag in head so mobile browsers report true CSS pixel widths
- **Comes back in:** [Declarative UI and JSX rules](../../react/components-jsx-and-rendering/declarative-ui-and-jsx-rules.md) — Choosing semantic HTML container elements like section and ul inside JSX
