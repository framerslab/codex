---
id: 1097ac3a-9f07-5002-85f4-956b6c2aab3c
slug: reward-modeling-and-ppo-rlhf
title: Reward modeling and PPO RLHF
summary: SFT makes a set of human demonstrations as likely as possible, and that objective does not tell
  a serious error, such as a made-up fact, from a harmless one, such as a synonym in place of another.
extractiveSummary: SFT makes a set of human demonstrations as likely as possible, and that objective does
  not tell a serious error, such as a made-up fact, from a harmless one, such as a synonym in place of
  another.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - transformers-and-llms
  - post-training-sft-rlhf-and-dpo
tags:
- computing
- distilled-summary
- post-training-sft-rlhf-and-dpo
- quarry-school
- transformers-and-llms
relationships:
  prerequisites: &id001
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates
  - transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Reward modeling and PPO RLHF

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Post-training: SFT, RLHF, DPO, and reasoning on [Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

SFT makes a set of human demonstrations as likely as possible, and that objective does not tell a serious error, such as a made-up fact, from a harmless one, such as a synonym in place of another. **Reinforcement Learning from Human Feedback (RLHF)** introduces a two-stage pipeline: first train a scalar **reward model** `r_phi(x, y)` on human preference comparisons `(x, y_w, y_l)` where `y_w` is preferred over `y_l`, then optimize the language model policy `pi_theta` against that learned score.

## Core Rule

Fit the scalar reward model with the pairwise Bradley-Terry loss `-log(sigmoid(r(x, y_w) - r(x, y_l)))`. Then maximize `E[r_phi(x, y)] - beta * KL(pi_theta || pi_ref)` with the clipped PPO surrogate `min(rho_t * A_t, clip(rho_t, 1 - eps, 1 + eps) * A_t)`. A larger `beta` keeps the policy closer to the reference.

## Key Steps

1. Initialize the reward model from the SFT backbone with a scalar linear head reading the final end-of-turn hidden vector, and evaluate all `K` ranked completions for one prompt in the same batch to compute all `K * (K - 1) / 2` pairwise Bradley-Terry loss terms with a single forward pass per completion.
2. Hold four model roles in the PPO loop: trainable actor `pi_theta`, trainable value critic `V_psi`, frozen reference `pi_ref`, and frozen reward model `r_phi`.
3. Build one reward per response token: minus `beta` times its KL term `log pi_theta(y_t | x, y_(1..t-1)) - log pi_ref(y_t | x, y_(1..t-1))`, with the log-probabilities recorded when the policy sampled the token, plus the score `r_phi(x, y)` on the last token. Then run generalized advantage estimation (GAE).
4. Update actor weights using the PPO clipped surrogate `min(rho_t * A_t, clip(rho_t, 1 - eps, 1 + eps) * A_t)` (commonly `eps = 0.2`) over a small number of PPO epochs per rollout batch, and train the critic in the same epochs to predict the estimated returns.
5. Plot proxy reward alongside KL divergence `KL(pi_theta || pi_ref)` and periodic held-out human or gold-reward checks. Overoptimization shows when the held-out score falls while the proxy reward rises; go back to a checkpoint from before the fall.

## Watch Out

A KL coefficient `beta` near zero leaves the optimizer free to chase the proxy reward, and too much optimization against that reward leads to **reward hacking**: the actor finds patterns (long, confident answers, hedging, or repeated rare tokens) that raise `r_phi` while the answers get less useful. Track the KL divergence, averaged over many sampled tokens, together with held-out evaluations and the proxy reward.

## Diagrams

![A left-to-right flowchart showing prompt x entering policy pi_theta to produce sampled reply y, which goes to reward model r_phi and reference policy pi_ref. The reward score, the reference log-probabilities, and the policy's own log-probabilities merge into a KL-penalized reward node, which feeds a clipped PPO update node with value critic V.](./assets/diagrams/reward-modeling-and-ppo-rlhf-picture-1.svg)

## Connections

- **Interactive lesson:** [Reward modeling and PPO RLHF on Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf.md)
- **Previous in unit:** [Supervised fine-tuning and chat templates](./supervised-fine-tuning-and-chat-templates.md)
- **Next in unit:** [Direct Preference Optimization and GRPO](./direct-preference-optimization-and-grpo.md)
- **Builds on:** [Supervised fine-tuning and chat templates](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates.md) — The reward model locates the chat template's closing end-of-turn token and reads its final hidden vector to score the assistant completion.
- **Builds on:** [Next-token cross-entropy and perplexity](../../transformers-and-llms/pretraining-objectives-data-and-scaling-laws/next-token-cross-entropy-and-perplexity.md) — PPO's per-token KL divergence penalty subtracts reference next-token log-probabilities from actor next-token log-probabilities across each generated response token.
- **Comes back in:** [Direct Preference Optimization and GRPO](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo.md) — DPO substitutes the closed-form KL-regularized RL optimum into the shift-invariant Bradley-Terry pairwise preference model so the intractable partition term cancels.
