---
id: aa53457b-f8c2-5029-9f65-7bc49b6cb67a
slug: direct-preference-optimization-and-grpo
title: Direct Preference Optimization and GRPO
summary: Standard PPO RLHF keeps four large models in memory and tunes sensitive RL hyperparameters.
extractiveSummary: Standard PPO RLHF keeps four large models in memory and tunes sensitive RL hyperparameters.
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
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates
  requires: *id001
  references:
  - linear-algebra
  - machine-learning
  seeAlso:
  - transformers-and-llms/post-training-sft-rlhf-and-dpo/lora-qlora-and-test-time-reasoning
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-29'
---

# Direct Preference Optimization and GRPO

> **Distilled Summary** — Part of [Large Language Models & Transformers](https://quarry.school/courses/transformers-and-llms/) → Post-training: SFT, RLHF, DPO, and reasoning on [Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Standard PPO RLHF keeps four large models in memory and tunes sensitive RL hyperparameters. **Direct Preference Optimization (DPO)** derives a closed-form mapping from reward to policy directly from the KL-regularized RL objective. Maximizing `E[r(x, y)] - beta * KL(pi || pi_ref)` yields the analytical solution `pi*(y | x) = (1 / Z(x)) * pi_ref(y | x) * exp(r(x, y) / beta)`, where `Z(x)` is a prompt-level normalizing partition function. Rearranging gives `r(x, y) = beta * log(pi*(y | x) / pi_ref(y | x)) + beta * log Z(x)`.

## Core Rule

For offline preference pairs, minimize `L_DPO = -log(sigmoid(beta * (delta_w - delta_l)))` where `delta_y = log pi_theta(y | x) - log pi_ref(y | x)`. For online verifiable tasks with group size `G`, compute `A_i = (r_i - mean(r)) / (std(r) + eps)` and apply the clipped policy ratio with an explicit `beta * KL(pi_theta || pi_ref)` penalty.

## Key Steps

1. In DPO, precompute or evaluate `log pi_ref(y_w | x)` and `log pi_ref(y_l | x)` once using the frozen SFT checkpoint, summing token log-probabilities over assistant response tokens only.
2. Tune `beta` (the DPO paper used `0.1`, and `0.5` for summarization) and monitor both chosen log-probability `log pi_theta(y_w | x)` and rejected log-probability separately rather than only their margin.
3. Define deterministic programmatic verifiers (exact symbolic answer matching, unit-test execution, or strict format checks) that assign scalar rewards solely from rule-based pass/fail evaluation rather than a learned reward model, while auditing parser and test-suite edge cases.
4. In GRPO, choose group size `G` (for example `8` to `64` rollouts per prompt) large enough that prompts of medium difficulty produce both passing and failing samples within a group.
5. Give every token of completion `o_i` its group advantage `A_i` in the clipped PPO surrogate. Add `beta` times the non-negative KL estimator `(pi_ref / pi_theta) - log(pi_ref / pi_theta) - 1` to the GRPO loss rather than folding KL into the scalar reward. It is unbiased for tokens sampled from `pi_theta`; the rollouts come from `pi_old`, so it is an approximation once the two differ.

## Watch Out

Two distinct failure modes appear in DPO and GRPO. In DPO, the preference margin `delta_w - delta_l` can increase while *both* `log pi_theta(y_w | x)` and `log pi_theta(y_l | x)` fall (likelihood displacement), and the probability they lose goes to other answers, some of them unwanted. In GRPO, prompts where all `G` rollouts pass or all `G` fail have zero reward variance and `A_i = 0` for every completion, so the clipped policy-advantage term contributes zero reward-driven gradient (only the separate KL regularization term toward `pi_ref`, when `beta > 0`, can still contribute a gradient), spending rollout compute without reward signal.

## Diagrams

![A left-to-right flowchart showing four stages: sampling G completions from the policy, scoring each completion with a reward source, computing group-normalized advantages A_i = (r_i - mean(r)) / (std(r) + eps), and applying the clipped policy update with KL regularization toward the reference policy.](./assets/diagrams/direct-preference-optimization-and-grpo-picture-1.svg)

## Connections

- **Interactive lesson:** [Direct Preference Optimization and GRPO on Quarry School](https://quarry.school/courses/transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/transformers-and-llms/post-training-sft-rlhf-and-dpo/direct-preference-optimization-and-grpo.md)
- **Previous in unit:** [Reward modeling and PPO RLHF](./reward-modeling-and-ppo-rlhf.md)
- **Next in unit:** [LoRA, QLoRA, and test-time reasoning](./lora-qlora-and-test-time-reasoning.md)
- **Builds on:** [Reward modeling and PPO RLHF](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/reward-modeling-and-ppo-rlhf.md) — DPO substitutes the closed-form KL-regularized RL optimum into the shift-invariant Bradley-Terry pairwise preference model so the intractable partition term cancels.
- **Builds on:** [Supervised fine-tuning and chat templates](../../transformers-and-llms/post-training-sft-rlhf-and-dpo/supervised-fine-tuning-and-chat-templates.md) — DPO evaluates its frozen reference policy from the SFT checkpoint and sums sequence log-probabilities strictly over assistant response tokens, matching assistant-only SFT masking.
