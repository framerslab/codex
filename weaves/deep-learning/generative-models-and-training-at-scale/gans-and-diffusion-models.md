---
id: 3cf2707c-e292-5b26-a93d-1a1ebe693568
slug: gans-and-diffusion-models
title: GANs and diffusion models
summary: A **Generative Adversarial Network (GAN)** pits a generator `G(z)` (mapping noise `z ~ p(z)`
  to synthetic samples) against a discriminator `D(x)` (estimating the probability that `x` came from
  real data `p_data` rather...
extractiveSummary: A **Generative Adversarial Network (GAN)** pits a generator `G(z)` (mapping noise `z
  ~ p(z)` to synthetic samples) against a discriminator `D(x)` (estimating the probability that `x` came
  from real data `p_data` rather...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - generative-models-and-training-at-scale
tags:
- computing
- deep-learning
- distilled-summary
- generative-models-and-training-at-scale
- quarry-school
relationships:
  prerequisites: &id001
  - deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders
  - deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/generative-models-and-training-at-scale/mixed-precision-gradient-accumulation-and-memory
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# GANs and diffusion models

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Generative models and training at scale on [Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A **Generative Adversarial Network (GAN)** pits a generator `G(z)` (mapping noise `z ~ p(z)` to synthetic samples) against a discriminator `D(x)` (estimating the probability that `x` came from real data `p_data` rather than `p_g`) in a two-player minimax game: `min_G max_D V(D, G) = E_(x ~ p_data)[log D(x)] + E_(z ~ p(z))[log(1 - D(G(z)))]`. For a fixed generator `G`, wherever `p_data(x) + p_g(x) > 0`, the optimal discriminator satisfies `D*(x) = p_data(x) / (p_data(x) + p_g(x))`; at the global equilibrium `p_g = p_data`, `D*(x) = 0.5` wherever the common density is positive (and is unconstrained where both densities vanish), giving `V(D*, G) = -log(4) ~= -1.3863` and matching minimization of Jensen-Shannon divergence between `p_data` and `p_g`. Early in training when `D(G(z))` is near `0`, `log(1 - D(G(z)))` has flat gradients with respect to `G`, so practical loops instead minimize the non-saturating loss `-log D(G(z))`, which has steeper gradients near `0` and shares the same fixed point. Because GAN training alternates saddle-point updates rather than minimizing one fixed scalar loss, it can exhibit **mode collapse** (where `G` maps diverse `z` inputs to only a small subset of real modes) or oscillating discriminator-generator dynamics.

## Core Rule

In GAN training, update `G` with the non-saturating objective `-log D(G(z))` and track sample diversity alongside discriminator outputs; in DDPM training, jump directly to random `t` via `alpha_bar_t`, condition the denoiser on `t`, and budget inference latency for multi-step reverse sampling.

## Key Steps

1. Precompute the DDPM schedule buffers `beta_t`, `alpha_t = 1 - beta_t`, and `alpha_bar_t = cumprod(alpha_t)` once before training.
2. Verify `alpha_bar_T` approaches `0` at the final step `T` before training (for example, `T = 1000` with linear `beta` from `1e-4` to `0.02` reaches `alpha_bar_1000 ~= 4e-5`) so `x_T` closely matches `N(0, I)`.
3. At each diffusion training step, sample uniform `t in {1..T}` and `eps ~ N(0, I)`, compute `x_t = sqrt(alpha_bar_t) * x_0 + sqrt(1 - alpha_bar_t) * eps`, and regress `eps_theta(x_t, t)` against `eps` with MSE.
4. In a GAN loop, detach `G(z)` when updating `D` so discriminator gradients do not flow backward through `G`, then freeze `D` parameters when updating `G` with `-log D(G(z))`.
5. Budget generation compute by counting denoiser forward passes (`T` passes for vanilla DDPM vs `1` pass for a GAN generator).

## Watch Out

In a DDPM, one shared network `eps_theta(x_t, t)` handles every noise level from nearly clean (`t = 1`) to almost pure Gaussian noise (`t = T`). Omitting timestep conditioning (or passing unnormalized raw integers `t` instead of sinusoidal/learned embeddings) leaves the denoiser unable to tell how much noise is present in `x_t`, causing reverse sampling to drift off the data manifold.

## Diagrams

![A two-series line chart over the linear diffusion schedule as step t increases: the signal weight sqrt(alpha_bar_t) decreases while the noise weight sqrt(1 - alpha_bar_t) rises.](./assets/diagrams/gans-and-diffusion-models-picture-1.svg)

## Connections

- **Interactive lesson:** [GANs and diffusion models on Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models.md)
- **Previous in unit:** [Autoencoders and variational autoencoders](./autoencoders-and-variational-autoencoders.md)
- **Next in unit:** [Mixed precision, gradient accumulation, and memory](./mixed-precision-gradient-accumulation-and-memory.md)
- **Builds on:** [Loss functions and softmax cross-entropy](../../deep-learning/neural-foundations-and-backpropagation/loss-functions-and-softmax-cross-entropy.md) — Using mean squared error (MSE) as the regression loss objective to train the DDPM noise predictor eps_theta(x_t, t) against Gaussian noise eps.
