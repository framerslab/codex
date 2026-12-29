---
id: d4abbf9f-c4b9-5ec1-bb63-c293d29cd8e5
slug: embedded-media-captions-and-svg
title: Embedded media, captions and SVG
summary: HTML embeds rich media directly through figure, audio, video, iframe, and inline svg elements
  without plugins.
extractiveSummary: HTML embeds rich media directly through figure, audio, video, iframe, and inline svg
  elements without plugins.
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
  - html-and-css/semantic-html-and-forms/accessible-data-tables
  - html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text
  requires: *id001
  references: []
  seeAlso:
  - html-and-css/semantic-html-and-forms/accessible-forms-labels-and-controls
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Embedded media, captions and SVG

> **Distilled Summary** — Part of [HTML and CSS](https://quarry.school/courses/html-and-css/) → Semantic HTML and forms on [Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

HTML embeds rich media directly through figure, audio, video, iframe, and inline svg elements without plugins. Pairing video that has audio with controls and WebVTT track captions exposes native playback controls and synchronized caption tracks, giving an iframe a descriptive title names the embedded frame in the accessibility tree, and setting a viewBox with an accessible name on scalable inline SVG maps vector coordinates to the container and exposes a text name.

## Core Rule

Give video and audio the controls attribute, attach WebVTT track captions to video with speech or meaningful audio, put a descriptive title on every iframe, and define viewBox on scalable inline SVG plus either role img with an accessible name or aria-hidden true for decorative icons.

## Key Steps

1. Wrap media and its caption in figure and figcaption so their association stays explicit in the DOM.
2. Add controls, source elements with MIME types, and a track kind="captions" element to video with speech or meaningful audio.
3. Set title on every iframe, add loading="lazy" for off-screen frames, and add sandbox when the embedded origin is untrusted.
4. Include viewBox on scalable inline svg elements; add role img and aria-label for informative diagrams, or aria-hidden true for decorative icons beside visible text.

## Watch Out

Autoplaying video with sound surprises visitors, disrupts screen reader speech, and is blocked by modern browsers unless muted. Never rely on autoplay without controls, and never omit viewBox on an inline SVG expecting width and height alone to scale its internal shapes: without viewBox, changing the rendered width clips the drawing instead of scaling it.

## Diagrams

![Flowchart from figure branching to video controls and figcaption, with video controls branching to source files and track captions.](./assets/diagrams/embedded-media-captions-and-svg-picture-1.svg)

## Connections

- **Interactive lesson:** [Embedded media, captions and SVG on Quarry School](https://quarry.school/courses/html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/html-and-css/semantic-html-and-forms/embedded-media-captions-and-svg.md)
- **Previous in unit:** [Accessible HTML data tables](./accessible-data-tables.md)
- **Next in unit:** [Accessible forms and controls](./accessible-forms-labels-and-controls.md)
- **Builds on:** [Links, lists and image alt text](../../html-and-css/semantic-html-and-forms/links-lists-and-images-with-alt-text.md) — Exposing informative graphics with an accessible name and hiding decorative graphics from screen readers
