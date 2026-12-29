---
id: 94a7387a-bf57-5ee7-813c-b2fbf289ba6e
slug: transfer-learning-and-vision-tasks
title: Transfer learning and vision tasks
summary: 'Convolutional backbones pretrained on large image datasets organize representations hierarchically:
  early layers detect generic edges, color contrasts, and textures, while deeper stages assemble domain-specific
  object...'
extractiveSummary: 'Convolutional backbones pretrained on large image datasets organize representations
  hierarchically: early layers detect generic edges, color contrasts, and textures, while deeper stages
  assemble domain-specific object...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - deep-learning
  - convolutional-networks-and-residual-architectures
tags:
- computing
- convolutional-networks-and-residual-architectures
- deep-learning
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - deep-learning/convolutional-networks-and-residual-architectures/residual-connections-and-deep-vision-backbones
  - deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization
  - deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency
  requires: *id001
  references:
  - calculus-1
  - linear-algebra
  - machine-learning
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Transfer learning and vision tasks

> **Distilled Summary** — Part of [Deep Learning](https://quarry.school/courses/deep-learning/) → Convolutional networks and residual architectures on [Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Convolutional backbones pretrained on large image datasets organize representations hierarchically: early layers detect generic edges, color contrasts, and textures, while deeper stages assemble domain-specific object parts. **Transfer learning** reuses those pretrained weights on a new target dataset instead of training from random initialization, reducing labeled-data and compute requirements when target visual statistics overlap the source domain.

## Core Rule

Match the exact input normalization mean, standard deviation, and channel ordering used during pretraining, warm up or linearly probe a newly initialized head before unfreezing the backbone at a lower learning rate, and check BatchNorm mode carefully whenever fine-tuning with small batch sizes.

## Key Steps

1. Load pretrained backbone weights and replace the final classification layer with a fresh head matching the target task (`K` classes, box+class predictors, or pixel decoder).
2. Apply the exact same pixel scaling and per-channel mean/std standardization used by the pretrained checkpoint.
3. Start with linear probing (backbone frozen, `requires_grad = False`) to establish a clean baseline and let the new head align before unfreezing deeper stages with a 5x-10x smaller learning rate.
4. For detection outputs, sort candidate boxes per class by confidence score and run NMS with an explicit IoU threshold (commonly `0.5`) to collapse duplicate boxes on the same object.

## Watch Out

Setting `param.requires_grad = False` on a frozen backbone freezes learnable weights and BatchNorm's affine `gamma` and `beta` parameters, but without also setting its BatchNorm layers to `eval()`, `train()`-mode forward passes still overwrite the pretrained `running_mean` and `running_var` buffers with small target mini-batch statistics, silently degrading feature quality. In object detection, running class-agnostic NMS when two different objects overlap (such as a person standing right in front of a bicycle) suppresses the valid lower-scoring class; run NMS per class unless single-class suppression is intended.

## Diagrams

![A branching diagram from a pretrained backbone into three task heads: classification using global average pooling and a linear layer, object detection using box and class heads followed by NMS with IoU, and semantic segmentation using decoder upsampling followed by per-pixel logits.](./assets/diagrams/transfer-learning-and-vision-tasks-picture-1.svg)

## Connections

- **Interactive lesson:** [Transfer learning and vision tasks on Quarry School](https://quarry.school/courses/deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/deep-learning/convolutional-networks-and-residual-architectures/transfer-learning-and-vision-tasks.md)
- **Previous in unit:** [Residual connections and deep vision backbones](./residual-connections-and-deep-vision-backbones.md)
- **Builds on:** [Batch, layer, and RMS normalization](../../deep-learning/optimization-regularization-and-normalization/batch-layer-and-rms-normalization.md) — Managing BatchNorm's affine gamma and beta parameters separately from its train()-mode running_mean and running_var buffers when freezing a pretrained backbone.
- **Builds on:** [Pooling, modern CNN blocks, and efficiency](../../deep-learning/convolutional-networks-and-residual-architectures/pooling-modern-cnn-blocks-and-efficiency.md) — Replacing global pooling with a spatial decoder for dense semantic segmentation because global pooling discards spatial coordinates.
