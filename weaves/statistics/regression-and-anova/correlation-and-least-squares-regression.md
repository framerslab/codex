---
id: b79a03ce-8926-534b-b9da-70f929aec814
slug: correlation-and-least-squares-regression
title: Correlation and least-squares regression
summary: Picture adjusting a straight ruler across a cloud of dots until the total squared vertical gaps
  between the dots and the ruler are as small as possible.
extractiveSummary: Picture adjusting a straight ruler across a cloud of dots until the total squared vertical
  gaps between the dots and the ruler are as small as possible.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - statistics
  - regression-and-anova
tags:
- distilled-summary
- mathematics
- quarry-school
- regression-and-anova
- statistics
relationships:
  prerequisites: &id001
  - statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores
  requires: *id001
  references:
  - college-algebra
  seeAlso:
  - statistics/regression-and-anova/residuals-r-squared-and-regression-inference
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Correlation and least-squares regression

> **Distilled Summary** — Part of [Statistics and Probability](https://quarry.school/courses/statistics/) → Regression and ANOVA on [Quarry School](https://quarry.school/courses/statistics/regression-and-anova/correlation-and-least-squares-regression/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/regression-and-anova/correlation-and-least-squares-regression.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture adjusting a straight ruler across a cloud of dots until the total squared vertical gaps between the dots and the ruler are as small as possible. When two quantitative variables are paired on each individual, a **scatter plot** shows those dots so you can inspect their direction, form, and strength. **Pearson correlation** r (from −1 to +1) summarizes the linear association: its sign gives the direction (positive for an upward trend, negative for a downward trend, 0 for no linear trend), while |r| measures how tightly the points follow a straight line. The **least-squares regression line** ŷ = b_{0} + b_{1}x is that best-fitting ruler, predicting y from x by minimizing squared vertical errors and always pivoting through the center of mass (x̄, ȳ).

## Core Rule

**Correlation** (defined when both s_{x} > 0 and s_{y} > 0): r = [[1|n − 1]] Σ ([[x_{i} − x̄|s_{x}]])([[y_{i} − ȳ|s_{y}]]), with −1 ≤ r ≤ 1. **Least-squares regression line** (uniquely determined when s_{x} > 0): ŷ = b_{0} + b_{1}x, where b_{1} = [[Σ(x_{i} − x̄)(y_{i} − ȳ)|Σ(x_{i} − x̄)²]] and b_{0} = ȳ − b_{1}x̄. When s_{y} > 0 as well, b_{1} = r · [[s_{y}|s_{x}]]; when s_{y} = 0 (all y-values identical), r is undefined while the centered-sums formula still gives b_{1} = 0 and the fitted line is ŷ = ȳ. Predictions are best supported inside the observed x-range; **extrapolation** outside that range requires outside domain or model justification because the linear trend is unverified there.

## Key Steps

1. Plot the scatter plot first and describe four features: direction (positive, negative, or no clear direction), form (linear, curved, or no discernible form), strength (weak, moderate, or strong), and unusual points.
2. Verify the pattern is reasonably linear before relying on Pearson r (a curved U-shape can give r = 0 despite a perfect relationship).
3. Compute the slope b_{1} = [[Σ(x_{i} − x̄)(y_{i} − ȳ)|Σ(x_{i} − x̄)²]], or use b_{1} = r · [[s_{y}|s_{x}]] when given summary statistics.
4. Anchor the line at (x̄, ȳ) to solve for the intercept: b_{0} = ȳ − b_{1}x̄.
5. Plug an in-range x into ŷ = b_{0} + b_{1}x for predictions, and interpret slope and intercept in context with units.

## Watch Out

Swapping s_{x} and s_{y} in b_{1} = r · [[s_{y}|s_{x}]], or extrapolating the line far outside the observed x-range (for example predicting a quiz score of 62 + 4(20) = 142 points for 20 study hours).

## Diagrams

![graph](./assets/diagrams/correlation-and-least-squares-regression-picture-1.svg)

## Connections

- **Interactive lesson:** [Correlation and least-squares regression on Quarry School](https://quarry.school/courses/statistics/regression-and-anova/correlation-and-least-squares-regression/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/statistics/regression-and-anova/correlation-and-least-squares-regression.md)
- **Next in unit:** [Residuals, R² and regression inference](./residuals-r-squared-and-regression-inference.md)
- **Builds on:** [Uniform, normal models and z-scores](../../statistics/probability-and-random-variables/uniform-normal-distributions-and-z-scores.md) — Expressing Pearson correlation r as the average product of standardized z-scores.
- **Comes back in:** [Residuals, R² and regression inference](../../statistics/regression-and-anova/residuals-r-squared-and-regression-inference.md) — Using predicted values from the least-squares regression line to compute residuals and R-squared.
