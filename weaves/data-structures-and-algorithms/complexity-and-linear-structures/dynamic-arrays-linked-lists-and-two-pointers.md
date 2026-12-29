---
id: 9d5dc130-3a9f-537c-b325-4326bb833209
slug: dynamic-arrays-linked-lists-and-two-pointers
title: Arrays, linked lists and two pointers
summary: A dynamic array stores items in contiguous memory slots for O(1) indexed lookup and O(1) amortized
  end appends, whereas a linked list connects heap-allocated nodes by pointers for O(1) insertion or removal
  at a known...
extractiveSummary: A dynamic array stores items in contiguous memory slots for O(1) indexed lookup and
  O(1) amortized end appends, whereas a linked list connects heap-allocated nodes by pointers for O(1)
  insertion or removal at a known...
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - data-structures-and-algorithms
  - complexity-and-linear-structures
tags:
- complexity-and-linear-structures
- computing
- data-structures-and-algorithms
- distilled-summary
- quarry-school
relationships:
  prerequisites: &id001
  - data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis
  - programming-in-python/lists-and-dictionaries/build-an-ordered-list
  - programming-in-python/define-your-own-objects/make-an-object-from-a-class
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Arrays, linked lists and two pointers

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Complexity and linear structures on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A dynamic array stores items in contiguous memory slots for O(1) indexed lookup and O(1) amortized end appends, whereas a linked list connects heap-allocated nodes by pointers for O(1) insertion or removal at a known node. The two-pointer technique walks two indices across a linear sequence in one pass, replacing nested loops with O(n) scans.

## Core Rule

Use a dynamic array (Python list) for O(1) random access and amortized O(1) end appends, and a linked list when splicing at known node references without shifting. On sorted or linear sequences, move two pointers monotonically so each monotone pointer crosses each element at most once; together the two pointers make O(n) moves using O(1) extra space.

## Key Steps

1. In a singly linked list, save curr.nxt before overwriting curr.nxt so you never orphan the remaining chain.
2. Use a dummy sentinel head node whenever an operation might insert or delete at the front of a linked list.
3. For opposite-end two pointers on a sorted list, initialize left = 0 and right = len(nums) - 1; when the sum is below the target advance left by 1, and when the sum is above the target retreat right by 1.
4. For fast-and-slow pointers on a linked list, advance slow by 1 node and fast by 2 nodes to find the midpoint or detect a cycle in O(1) space.

## Watch Out

Applying opposite-end two pointers to an unsorted array fails silently because moving left or right no longer guarantees monotonic sums. In a singly linked list, overwriting curr.nxt before saving the old next pointer breaks the chain and loses the rest of the list.

## Diagrams

![Left-to-right diagram of a singly linked list where Head points to the first node and each node links via a next arrow to the following node.](./assets/diagrams/dynamic-arrays-linked-lists-and-two-pointers-picture-1.svg)

## Connections

- **Interactive lesson:** [Arrays, linked lists and two pointers on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/complexity-and-linear-structures/dynamic-arrays-linked-lists-and-two-pointers.md)
- **Previous in unit:** [Recursion trees and amortized analysis](./recursion-and-amortized-analysis.md)
- **Next in unit:** [Stacks, queues and sliding windows](./stacks-queues-prefix-sums-and-sliding-windows.md)
- **Builds on:** [Recursion trees and amortized analysis](../../data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis.md) — Applies amortized doubling analysis to explain why dynamic array end appends take O(1) amortized time.
- **Builds on:** [Build an ordered list](../../programming-in-python/lists-and-dictionaries/build-an-ordered-list.md) — Connects Python list indexing and appending to underlying contiguous dynamic array complexity.
- **Builds on:** [Make an object from a class](../../programming-in-python/define-your-own-objects/make-an-object-from-a-class.md) — Instantiates Node objects from a custom Python class to link values by reference.
- **Comes back in:** [Stacks, queues and sliding windows](../../data-structures-and-algorithms/complexity-and-linear-structures/stacks-queues-prefix-sums-and-sliding-windows.md) — Uses the O(n) front-shift cost of contiguous arrays to motivate collections.deque for O(1) FIFO queues.
