---
id: 54600d70-553b-582c-8d6a-aa9dcb25ecda
slug: autoencoders-and-variational-autoencoders
title: Autoencoders and variational autoencoders
summary: A deterministic **autoencoder** pairs an encoder `z = f_enc(x)` that compresses an input `x`
  into a lower-dimensional bottleneck vector `z` with a decoder `x_hat = f_dec(z)` trained to minimize
  reconstruction error...
extractiveSummary: A deterministic **autoencoder** pairs an encoder `z = f_enc(x)` that compresses an
  input `x` into a lower-dimensional bottleneck vector `z` with a decoder `x_hat = f_dec(z)` trained to
  minimize reconstruction error...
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
  - deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation
  - deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso:
  - deep-learning/generative-models-and-training-at-scale/gans-and-diffusion-models
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Autoencoders and variational autoencoders

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Generative models and training at scale on [Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A deterministic **autoencoder** pairs an encoder `z = f_enc(x)` that compresses an input `x` into a lower-dimensional bottleneck vector `z` with a decoder `x_hat = f_dec(z)` trained to minimize reconstruction error such as `||x - x_hat||^2`. Because no distribution constraint shapes the bottleneck, a plain autoencoder can pack training examples onto isolated islands in latent space, leaving large regions that decode to arbitrary outputs when sampled directly.

## Core Rule

Have the VAE encoder predict `mu` and either `logvar` (with `sigma = exp(0.5 * logvar)`) or a strictly positive scale `sigma`, sample via `z = mu + sigma * eps`, and minimize `loss = recon_loss + kl_loss` while logging both terms separately to detect posterior collapse.

## Key Steps

1. Split the encoder output head into two unconstrained linear layers producing `mu` and `logvar` of shape `(B, d_z)`.
2. Compute `sigma = exp(0.5 * logvar)`, draw `eps ~ N(0, I)` of shape `(B, d_z)`, and form `z = mu + sigma * eps`.
3. Evaluate the closed-form per-example KL divergence `-0.5 * sum(1 + logvar - mu^2 - exp(logvar), axis=-1)` and average over the batch.
4. Pass `z` through the decoder to obtain the reconstruction `x_hat`, compute per-example reconstruction negative log-likelihood (summed across feature dimensions so its scale matches the summed KL term), and minimize `recon + kl`.
5. Monitor `kl` across training epochs; if `kl` collapses near `0` while reconstruction stagnates, inspect decoder capacity or KL warmup scheduling.

## Watch Out

Because `ELBO = -recon_loss - kl_loss` is *maximized*, gradient descent minimizes `-ELBO = recon_loss + kl_loss`. Writing `loss = recon_loss - kl_loss` by copying the minus sign from the ELBO equation drives `D_KL` toward infinity and causes `logvar` to overflow to `NaN` within a few steps. Also avoid averaging `recon_loss` across pixels while summing `kl_loss` across latent dimensions, which silently multiplies the relative KL weight by the number of pixels.

## Diagrams

![A left-to-right flowchart: Input x enters Encoder producing mu and logvar; a separate KL branch computes KL(q || N(0,I)), while mu, sigma=exp(0.5*logvar), and external noise eps combine at z = mu + sigma * eps, which feeds Decoder to yield x_hat and Reconstruction loss.](./assets/diagrams/autoencoders-and-variational-autoencoders-picture-1.svg)

## Connections

- **Interactive lesson:** [Autoencoders and variational autoencoders on Quarry School](https://quarry.school/courses/deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/generative-models-and-training-at-scale/autoencoders-and-variational-autoencoders.md)
- **Next in unit:** [GANs and diffusion models](./gans-and-diffusion-models.md)
- **Builds on:** [Computation graphs and backpropagation](../../deep-learning/neural-foundations-and-backpropagation/computation-graphs-and-backpropagation.md) — Expressing latent sampling as deterministic operations z = mu + sigma * eps so standard backpropagation can propagate local derivatives dz/dmu = 1 and dz/dsigma = eps into encoder weights.
- **Builds on:** [Tensors, affine layers, and activations](../../deep-learning/neural-foundations-and-backpropagation/tensors-affine-layers-and-activations.md) — Leaving the final encoder output layers linear and unconstrained so they emit real-valued mu and logvar tensors of shape (B, d_z).
