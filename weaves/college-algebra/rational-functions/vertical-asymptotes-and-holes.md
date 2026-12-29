---
id: 2a69b826-0110-54e3-bea8-cc7f0b209d2b
slug: vertical-asymptotes-and-holes
title: Vertical asymptotes and holes
summary: Picture a long sidewalk.
extractiveSummary: Picture a long sidewalk.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - rational-functions
tags:
- college-algebra
- distilled-summary
- mathematics
- quarry-school
- rational-functions
relationships:
  prerequisites: &id001
  - college-algebra/rational-functions/the-domain-of-a-rational-function
  - college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/rational-functions/horizontal-and-slant-asymptotes
  - college-algebra/rational-functions/intercepts-of-a-rational-function
  - college-algebra/rational-functions/graphing-a-rational-function-from-its-features
  - college-algebra/rational-functions/writing-a-rational-function-from-its-graph
  - college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph
  - calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables
  - calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-06'
---

# Vertical asymptotes and holes

> **Distilled Summary** — Part of [College Algebra](https://quarry.school/courses/college-algebra/) → Rational functions on [Quarry School](https://quarry.school/courses/college-algebra/rational-functions/vertical-asymptotes-and-holes/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/vertical-asymptotes-and-holes.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a long sidewalk. In the last lesson you found the inputs where the bottom of a rational function is zero: places where the sidewalk has no pavement. This lesson sorts those places into two kinds. One kind is a wall. Near it the graph shoots straight up or straight down, hugging an invisible vertical line it never touches. That line is called a vertical asymptote. The other kind is a missing paving stone: one single point is gone, and the path carries on at the same height on the other side. That is called a hole. To tell which one you have, factor the top and the bottom. A factor (x − a) that cancels away, with no copy of it left in the bottom, leaves a hole at x = a. A factor (x − a) that stays in the bottom builds a wall at x = a.

## Core Rule

Factor the top and the bottom and cancel every common factor. If x = a still makes the bottom zero after canceling, the line x = a is a **vertical asymptote**. If x = a makes the original bottom zero but no longer makes the simplified bottom zero, the graph has a **hole** (a **removable discontinuity**) at x = a, and the height of the hole is the value of the simplified formula at a.

## Key Steps

1. Factor the top and the bottom completely.
2. Set the original bottom equal to 0 and solve. These are the inputs the function cannot take. Every break in the graph sits at one of them.
3. Cancel every factor that appears in both the top and the bottom. Write the simplified formula, and keep a note of every input you excluded in step 2.
4. Test each excluded input in the simplified bottom. If the bottom is still zero there, the line x = a is a vertical asymptote.
5. If the simplified bottom is no longer zero there, the graph has a hole at x = a. Plug a into the simplified formula to get the height b, and write the hole as the point (a, b).

## Watch Out

The most common mistake is to stop at the domain: you find the zeros of the bottom and call every one of them a vertical asymptote. Some of them may be holes. Always factor and cancel first, then sort each excluded input by whether it still makes the simplified bottom zero. Still zero means a wall. No longer zero means a hole, with its height taken from the simplified formula.

## Diagrams

![The graph of y = 1/(x − 2) for x from −2 to 6, with the asymptotes marked.](./assets/diagrams/vertical-asymptotes-and-holes-picture-1.svg)

## Connections

- **Interactive lesson:** [Vertical asymptotes and holes on Quarry School](https://quarry.school/courses/college-algebra/rational-functions/vertical-asymptotes-and-holes/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/rational-functions/vertical-asymptotes-and-holes.md)
- **Previous in unit:** [The domain of a rational function](./the-domain-of-a-rational-function.md)
- **Next in unit:** [Horizontal and slant asymptotes](./horizontal-and-slant-asymptotes.md)
- **Builds on:** [The domain of a rational function](../../college-algebra/rational-functions/the-domain-of-a-rational-function.md) — Starting from the inputs that make the bottom zero
- **Builds on:** [The reciprocal function and arrow notation](../../college-algebra/rational-functions/the-reciprocal-function-and-arrow-notation.md) — Using that dividing by a tiny number gives a huge output
- **Comes back in:** [Intercepts of a rational function](../../college-algebra/rational-functions/intercepts-of-a-rational-function.md) — Telling a hole from an x-intercept
- **Comes back in:** [Graphing a rational function from its features](../../college-algebra/rational-functions/graphing-a-rational-function-from-its-features.md) — Marking a hole where a canceled factor leaves no copy in the bottom
- **Comes back in:** [Writing a rational function from its graph](../../college-algebra/rational-functions/writing-a-rational-function-from-its-graph.md) — Turning a vertical asymptote into a factor of the bottom
- **Comes back in:** [The logarithmic function, its domain and its graph](../../college-algebra/logarithmic-functions/the-logarithmic-function-its-domain-and-its-graph.md) — Marking a vertical asymptote that the graph approaches but never touches
- **Comes back in:** [Limits from graphs and tables](../../calculus-1/limits-and-continuity/understanding-limits-from-graphs-and-tables.md) — Reading a hole where a graph approaches a finite height even when the value at x = a is missing.
- **Comes back in:** [Limit laws and the Squeeze Theorem](../../calculus-1/limits-and-continuity/computing-limits-algebraically-and-squeeze-theorem.md) — Canceling shared zero factors that produce removable holes.
