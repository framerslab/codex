---
id: f0f01e89-a7a9-5fea-8d22-8836e7c21497
slug: largest-and-smallest-values-on-an-interval
title: Largest and smallest values on an interval
summary: On a closed interval, find a polynomial's largest and smallest outputs by comparing every hilltop
  and valley inside the interval with both included endpoints.
extractiveSummary: On a closed interval, find a polynomial's largest and smallest outputs by comparing
  every hilltop and valley inside the interval with both included endpoints.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - graphs-of-polynomial-functions
tags:
- college-algebra
- graphs-of-polynomial-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001
  - college-algebra/graphs-of-polynomial-functions/writing-a-formula-from-a-graph
  requires: *id001
  references: []
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-17'
---

# Largest and smallest values on an interval

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/largest-and-smallest-values-on-an-interval/) (College Algebra → Graphs of polynomial functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/largest-and-smallest-values-on-an-interval.md).

## The Idea

On a closed interval, find a polynomial's largest and smallest outputs by comparing every hilltop and valley inside the interval with both included endpoints.

## The Rule

- On a closed interval a <= x <= b, a polynomial always has a global maximum and a global minimum.
- Each one sits at a local maximum or local minimum inside the interval, or at an endpoint.
- The maximum or minimum is the output, the y-value; where it happens is the input, the x-value. An excluded endpoint can be approached, but an answer is never reached there.

## How It Works

1. Read the interval, and note which endpoints are included. An excluded endpoint cannot be where a maximum or minimum happens, though its height may be reached at another allowed input.
2. If the polynomial is constant, its one height is both the global maximum and the global minimum, at every allowed input.
3. Otherwise, find each local maximum (at least as high as nearby points, a hilltop) and local minimum (at least as low, a valley) strictly inside the interval. Use the marked features and check them with the formula; points from a table alone cannot rule out a turn between them.
4. On a bounded interval, work out the output at each hilltop, each valley and each included endpoint. The largest is the global maximum, and the smallest the global minimum. A higher height approached at an excluded end rules out that maximum, a lower one rules out that minimum, and with no candidate there is none.
5. Give each answer as the output once, with every input where it happens; ties are allowed.

## Worked Example

**Question:** The graph of f(x) = x³ − 12x on −3 <= x <= 5 has exactly two turns inside the interval: a hilltop at (−2, 16) and a valley at (2, −16). Find the local and global maximums and minimums on this interval.

1. Ends: f(−3) = −27 + 36 = 9 and f(5) = 125 − 60 = 65.
2. Hilltop: f(−2) = −8 + 24 = 16. Valley: f(2) = 8 − 24 = −16.
3. Compare: 65 > 16 > 9 > −16.

**Answer:** Local maximum 16 at x = −2; local minimum −16 at x = 2. Global maximum 65 at x = 5, the right end; global minimum −16 at x = 2.

## Watch Out

Choosing the highest hilltop and ignoring the ends. Compare every hilltop and valley inside the interval with every included end.

## Quick Check

**Check:** On a closed interval, a polynomial's only hilltop has height 10, its only valley has height −3, and its ends have heights 4 and 12. What is its global maximum?

- 12
- 10
- 4
- −3

**Answer:** 12

**Why:** Compare the hilltop with both included ends: 12 > 10 > 4, so the end at height 12 is the highest.

## Spoken Summary

A hilltop is the highest point nearby, and a valley is the lowest point nearby. The hilltop's height is a local maximum, and the valley's height a local minimum. A global maximum or minimum is the highest or lowest output on the whole allowed interval. On a closed interval, a polynomial always has both. On a closed interval, each one is at a hilltop, a valley, or an end, so compare those heights; a flat graph's one height is both. For x cubed minus twelve x, from negative three to five, the hilltop is sixteen and the valley is negative sixteen, but the right end reaches sixty-five. So the global maximum is sixty-five, at x equals five.

## Diagrams

![The graph of y = 16 for x from −4 to 4.](./assets/diagrams/largest-and-smallest-values-on-an-interval-picture-1.svg)

## Connections

- **Interactive lesson:** [Largest and smallest values on an interval on Quarry School](https://quarry.school/courses/college-algebra/graphs-of-polynomial-functions/largest-and-smallest-values-on-an-interval/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/graphs-of-polynomial-functions/largest-and-smallest-values-on-an-interval.md)
- **Previous in unit:** [Writing a formula from a graph](./writing-a-formula-from-a-graph.md)
