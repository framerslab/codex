---
id: 7b743459-c2bf-518d-ac68-5a23b847a921
slug: hash-tables-collisions-and-load-factor
title: Hash tables, collisions and load factor
summary: A hash table maps each key through a hash function into an integer bucket index in an array,
  giving O(1) expected time for lookup and delete and O(1) expected amortized time for insert under uniform
  hashing.
extractiveSummary: A hash table maps each key through a hash function into an integer bucket index in
  an array, giving O(1) expected time for lookup and delete and O(1) expected amortized time for insert
  under uniform hashing.
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - computing
  topics:
  - data-structures-and-algorithms
  - hashing-and-sorting
tags:
- computing
- data-structures-and-algorithms
- distilled-summary
- hashing-and-sorting
- quarry-school
relationships:
  prerequisites: &id001
  - data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis
  - programming-in-python/lists-and-dictionaries/look-up-a-key
  requires: *id001
  references:
  - programming-in-python
  seeAlso:
  - data-structures-and-algorithms/hashing-and-sorting/binary-search-and-invariants
  - data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-10'
---

# Hash tables, collisions and load factor

> **Distilled Summary** — Part of [Data Structures and Algorithms](https://quarry.school/courses/data-structures-and-algorithms/) → Hashing and sorting on [Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

A hash table maps each key through a hash function into an integer bucket index in an array, giving O(1) expected time for lookup and delete and O(1) expected amortized time for insert under uniform hashing. When two distinct keys map to the same slot, a collision occurs and must be resolved by separate chaining or open addressing while keeping the load factor low through resizing.

## Core Rule

Keep the load factor alpha = n / m bounded by doubling and rehashing once alpha crosses its configured load-factor threshold; under uniform or universal hashing, lookup and delete take O(1 + alpha) = O(1) expected time, and insertion takes O(1) expected amortized time (an individual resizing insert takes Theta(n) time). Under adversarial or degenerate hashes where every key lands in one bucket, worst-case lookup degrades to O(n).

## Key Steps

1. In production, choose a hash function that mixes all bits of the key uniformly before compressing it to `[0, m - 1]`; small teaching examples (including the worked table below) often simplify this to `key % m` so bucket indices can be checked by hand.
2. In separate chaining, scan the target bucket's chain to update an existing key or append a new `(key, value)` pair.
3. In open addressing, mark deleted slots with a tombstone sentinel rather than clearing them to empty so later probes do not stop early.
4. Use a Python `dict` or `set` to replace inner search loops with O(1) expected complement or membership lookups.

## Watch Out

Never use a mutable object such as a Python `list` as a dictionary key: if a key's value changes after insertion, its hash changes and lookups look in the wrong bucket. In open addressing, forgetting tombstones on delete breaks probe chains for keys stored further along the cluster.

## Diagrams

![Left-to-right hash table diagram showing two colliding keys mapping to the same bucket chain and a third key mapping to a separate bucket.](./assets/diagrams/hash-tables-collisions-and-load-factor-picture-1.svg)

## Connections

- **Interactive lesson:** [Hash tables, collisions and load factor on Quarry School](https://quarry.school/courses/data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/data-structures-and-algorithms/hashing-and-sorting/hash-tables-collisions-and-load-factor.md)
- **Next in unit:** [Binary search and loop invariants](./binary-search-and-invariants.md)
- **Builds on:** [Recursion trees and amortized analysis](../../data-structures-and-algorithms/complexity-and-linear-structures/recursion-and-amortized-analysis.md) — Uses doubling-and-rehashing amortized analysis to keep expected hash table inserts at O(1).
- **Builds on:** [Look up a key](../../programming-in-python/lists-and-dictionaries/look-up-a-key.md) — Explains the hash bucket and collision machinery behind Python's dict key lookups.
- **Comes back in:** [Binary heaps, priority queues and tries](../../data-structures-and-algorithms/trees-heaps-and-graphs/heaps-priority-queues-and-tries.md) — Stores each trie node's outgoing character edges in a hash-backed Python dictionary for O(1) step transitions.
