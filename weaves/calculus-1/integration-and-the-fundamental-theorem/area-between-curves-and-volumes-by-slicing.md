---
id: 67f819fa-3f96-535d-868f-74faec46cee7
slug: area-between-curves-and-volumes-by-slicing
title: Areas and volumes by slicing
summary: Finding the volume of a loaf of bread by summing the areas of thin parallel slices times their
  thickness is the core idea of **integration by slicing**.
extractiveSummary: Finding the volume of a loaf of bread by summing the areas of thin parallel slices
  times their thickness is the core idea of **integration by slicing**.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - calculus-1
  - integration-and-the-fundamental-theorem
tags:
- calculus-1
- distilled-summary
- integration-and-the-fundamental-theorem
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - calculus-1/integration-and-the-fundamental-theorem/integration-by-u-substitution
  - calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus
  requires: *id001
  references:
  - college-algebra
  - trigonometry
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Areas and volumes by slicing

> **Distilled Summary** — Part of [Calculus 1](https://quarry.school/courses/calculus-1/) → Integration and the Fundamental Theorem on [Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/area-between-curves-and-volumes-by-slicing/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/area-between-curves-and-volumes-by-slicing.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Finding the volume of a loaf of bread by summing the areas of thin parallel slices times their thickness is the core idea of **integration by slicing**. In the plane, stacking thin vertical or horizontal strips finds the area between two curves; in three dimensions, stacking circular **disks** or hollowed **washers** computes the volume of a solid of revolution.

## Core Rule

Area: ∫_{a}^{b} (top − bottom) dx or ∫_{c}^{d} (right − left) dy. Volume by slicing: V = ∫_{a}^{b} A(x) dx (or ∫_{c}^{d} A(y) dy for horizontal slices). For a horizontal axis of revolution (vertical slices), disk method: V = π ∫_{a}^{b} (R(x))² dx; washer method (when each perpendicular slice sweeps out one uninterrupted radial band [r(x), R(x)] around the rotation axis, not multiple disconnected radial bands): V = π ∫_{a}^{b} ((R(x))² − (r(x))²) dx, where R is the farthest perpendicular distance from the axis to the slice and r is the shortest distance from the axis to the slice (with r = 0 whenever the slice touches or crosses the axis). For a vertical axis of revolution, perpendicular slices are horizontal, so express the radii as R(y) and r(y) and integrate with dy: V = π ∫_{c}^{d} (R(y))² dy or V = π ∫_{c}^{d} ((R(y))² − (r(y))²) dy.

## Key Steps

1. Sketch the region and identify its actual boundary limits, combining curve intersections with any prescribed boundary lines (such as x = 0 when two curves meet only at x = 1).
2. Draw one sample strip to decide whether vertical (dx) or horizontal (dy) slicing keeps one single integral.
3. Write slice length s = top − bottom (or right − left), then build the cross-sectional area A from s.
4. For rotation around a shifted axis y = k, measure outer radius R and inner radius r perpendicularly from y = k (setting r = 0 if the slice meets the axis) and integrate π(R² − r²); if a slice crosses disjoint radial bands, sum π(R² − r²) across each band.

## Watch Out

Measuring disk or washer radii from the x-axis when rotating around a shifted line y = k; always take R and r as perpendicular distance from y = k.

## Diagrams

![The graph of y = −x² + 4 for x from −2.5 to 2, solid, beside y = x + 2, dashed.](./assets/diagrams/area-between-curves-and-volumes-by-slicing-picture-1.svg)

## Connections

- **Interactive lesson:** [Areas and volumes by slicing on Quarry School](https://quarry.school/courses/calculus-1/integration-and-the-fundamental-theorem/area-between-curves-and-volumes-by-slicing/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/calculus-1/integration-and-the-fundamental-theorem/area-between-curves-and-volumes-by-slicing.md)
- **Previous in unit:** [Integration by u-substitution](./integration-by-u-substitution.md)
- **Builds on:** [Fundamental Theorem of Calculus](../../calculus-1/integration-and-the-fundamental-theorem/the-fundamental-theorem-of-calculus.md) — Evaluating area and cross-sectional volume slice integrals via FTC Part 2.
