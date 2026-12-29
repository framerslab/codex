---
id: e5802da0-4ca1-5fd3-8931-5b7064842306
slug: linear-growth-adds-exponential-growth-multiplies
title: Linear growth adds, exponential growth multiplies
summary: With equally spaced inputs, equal differences of the outputs mean a linear function, and equal
  ratios, the same positive number other than 1, mean an exponential function.
extractiveSummary: With equally spaced inputs, equal differences of the outputs mean a linear function,
  and equal ratios, the same positive number other than 1, mean an exponential function.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - college-algebra
  - exponential-functions
tags:
- college-algebra
- exponential-functions
- mathematics
- quarry-school
- simple-edition
relationships:
  prerequisites: &id001 []
  requires: *id001
  references: []
  seeAlso:
  - college-algebra/exponential-functions/the-exponential-function-f-x-a-b-x
  - college-algebra/exponential-functions/growth-and-decay-by-a-percent
  - college-algebra/exponential-functions/find-the-equation-from-two-points
  - college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time
  - college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-11-27'
---

# Linear growth adds, exponential growth multiplies

> **Simple Edition** — Distilled from [Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies/) (College Algebra → Exponential functions). Read the full CC BY 4.0 lesson in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies.md).

## The Idea

With equally spaced inputs, equal differences of the outputs mean a linear function, and equal ratios, the same positive number other than 1, mean an exponential function.

## The Rule

- For equally spaced inputs, when all the output differences are equal, the points fit a linear function.
- For equally spaced inputs, when the outputs are not 0 and their ratios, each one divided by the one before, are all the same positive number other than 1, the points fit an exponential function.
- For inputs 1 apart that ratio is the growth factor b; for inputs d apart it is b^{d}.

## How It Works

1. Use three or more points: two points with different positive outputs fit both a line and an exponential.
2. Put the inputs in increasing order, and check that they go up in equal steps; if they do not, this test does not apply.
3. Subtract each output from the next. All the same: linear.
4. If the differences vary and no output is 0, divide each output by the one before: all the same positive number other than 1 means exponential, and anything else means neither. If the differences vary and an output is 0, the points fit neither.
5. For inputs 1 apart, the ratio is the growth factor b.

## Worked Example

**Question:** A table pairs x = 0, 1, 2, 3 with y = 6, 18, 54, 162. Linear, exponential or neither?

1. The inputs go up by 1.
2. Differences: 12, 36 and 108, not equal.
3. Ratios: 18 ÷ 6 = 3, 54 ÷ 18 = 3 and 162 ÷ 54 = 3.

**Answer:** Exponential, with growth factor 3.

## Watch Out

Calling a table exponential because its outputs grow fast. For x = 0 to 4, y = 1, 4, 9, 16, 25 grows fast, but its ratios 4, 2.25, about 1.78 and about 1.56 change. Test the ratios.

## Quick Check

**Check:** The outputs at x = 0, 1, 2, 3 are 5, 10, 20, 40. What fits?

- Exponential, factor 2
- Linear, slope 5
- Linear, slope 2
- Neither

**Answer:** Exponential, factor 2

**Why:** Each output is 2 times the one before, while the differences 5, 10 and 20 change.

## Spoken Summary

One job pays a dollar more each day: one, two, three, four. Another starts at one cent and doubles: one, two, four, eight. The first adds the same amount each step, which makes a straight line. The second multiplies by the same number each step: starting from a positive amount and doubling makes a curve that starts slowly and then shoots up. To tell them apart, use three or more points with evenly spaced inputs: subtract first; only if the differences vary and no output is zero, divide. It is exponential when every ratio is the same positive number other than one. For six, eighteen, fifty-four, one hundred sixty-two, each output is three times the one before, so it is exponential.

## Diagrams

![The graph of y = 2^x for x from −2 to 5, solid, beside y = 2x + 1, dashed.](./assets/diagrams/linear-growth-adds-exponential-growth-multiplies-picture-1.svg)

## Connections

- **Interactive lesson:** [Linear growth adds, exponential growth multiplies on Quarry School](https://quarry.school/courses/college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/college-algebra/exponential-functions/linear-growth-adds-exponential-growth-multiplies.md)
- **Next in unit:** [The exponential function f(x) = a · b^{x}](./the-exponential-function-f-x-a-b-x.md)
- **Comes back in:** [Growth and decay by a percent](../../college-algebra/exponential-functions/growth-and-decay-by-a-percent.md) — Treating a repeated percent change as repeated multiplication
- **Comes back in:** [Find the equation from two points](../../college-algebra/exponential-functions/find-the-equation-from-two-points.md) — Comparing outputs by their ratio to find the factor
- **Comes back in:** [Half-life and doubling time](../../college-algebra/exponential-and-logarithmic-models/half-life-and-doubling-time.md) — Multiplying by the same factor over equal intervals
- **Comes back in:** [Choosing a model for data](../../college-algebra/exponential-and-logarithmic-models/choosing-a-model-for-data.md) — Testing for an exponential model by a constant ratio
