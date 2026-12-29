---
id: d86bd93f-6860-5fb7-845e-ee226b38c986
slug: finite-automata-and-regular-languages
title: Finite automata and regular languages
summary: 'Picture a subway turnstile with two positions, Locked and Unlocked: dropping a coin unlocks
  it and pushing through locks it again, so the turnstile remembers only its current position, never how
  many commuters passed...'
extractiveSummary: 'Picture a subway turnstile with two positions, Locked and Unlocked: dropping a coin
  unlocks it and pushing through locks it again, so the turnstile remembers only its current position,
  never how many commuters passed...'
version: 1.0.0
contentType: lesson
taxonomy:
  subjects:
  - mathematics
  topics:
  - discrete-mathematics
  - graphs-trees-and-automata
tags:
- discrete-mathematics
- distilled-summary
- graphs-trees-and-automata
- mathematics
- quarry-school
relationships:
  prerequisites: &id001
  - discrete-mathematics/graphs-trees-and-automata/planarity-coloring-and-matching
  - discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion
  - discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets
  - computer-science-foundations/operating-systems/follow-a-process-through-its-states
  requires: *id001
  references:
  - college-algebra
  - computer-science-foundations
  seeAlso: []
publishing:
  status: published
  license: CC-BY-4.0
  lastUpdated: '2026-12-11'
---

# Finite automata and regular languages

> **Distilled Summary** — Part of [Discrete Mathematics](https://quarry.school/courses/discrete-mathematics/) → Graphs, trees, and automata on [Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages/). Full CC BY 4.0 Markdown lives in [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages.md); this note upgrades automatically when the unit's signed Simple Edition is finalized.

## Overview

Picture a subway turnstile with two positions, Locked and Unlocked: dropping a coin unlocks it and pushing through locks it again, so the turnstile remembers only its current position, never how many commuters passed earlier. A **deterministic finite automaton (DFA)** models that fixed-memory machine, taking one fixed step per input symbol and accepting when the final state belongs to the accepting set F. A **nondeterministic finite automaton (NFA)** relaxes that rule by allowing multiple arrows for the same symbol (in the diagram below, reading 0 at q₀ can both stay at q₀ and branch to q₁) as well as empty-input λ-jumps, while a **regular expression** describes text patterns concisely with choice, concatenation, and repetition (such as (0|1)*01 for any binary string ending in '01'). All three models capture the exact same **regular languages**, whereas finite memory prevents them from recognizing languages like {0^{n}1^{n} : n ≥ 0}.

## Core Rule

A DFA is a 5-tuple M = (Q, Σ, δ, q₀, F) consisting of a finite state set Q, a finite alphabet Σ, a transition function δ : Q × Σ → Q giving one next state per (state, symbol) pair, a start state q₀ ∈ Q, and an accepting set F ⊆ Q. Its extended transition function δ*(q, w) processes a string via δ*(q, λ) = q and δ*(q, wa) = δ(δ*(q, w), a), and M accepts w iff δ*(q₀, w) ∈ F. An NFA allows zero, one, or many next states plus λ-transitions (which consume no input symbol and may move to another state or self-loop on the same state), accepting w iff at least one path from q₀ consumes w and ends in F. Regular expressions (built from atoms a ∈ Σ, λ, and ∅ using union R|S, concatenation RS, and Kleene star R*), NFAs, and DFAs all define the exact same regular languages (Kleene's theorem).

## Key Steps

1. Identify the exact finite piece of memory the machine must track (such as remainder mod 3, parity of 1s, or the last two symbols read) and assign one state per memory value.
2. Mark the start state q₀ and every accepting state in F: for a DFA (or an NFA without λ-transitions), q₀ ∈ F iff the empty string λ belongs to the language; in an NFA with λ-transitions, λ is accepted iff the λ-closure of {q₀} (all states reachable from q₀ via zero or more λ-transitions) intersects F.
3. For a DFA, verify EVERY state has exactly one outgoing arrow for EVERY symbol in Σ (add a dead/trap state if invalid patterns must stay rejected forever).
4. Convert an NFA (with or without λ-transitions) to a DFA by subset construction: define the λ-closure of a state set as all states reachable from it by zero or more λ-transitions, start at the λ-closure of {q₀}, form each next DFA state for reachable subset S and symbol a as the λ-closure of the union of all a-successors of states in S, and mark a subset accepting whenever it contains at least one NFA accepting state.
5. Convert a regular expression to an equivalent λ-NFA with one start and one accepting state by structural induction: base cases use two states with an a-edge for symbol a ∈ Σ, a λ-edge for λ, and no edge for ∅. Always take fresh vertex-disjoint copies of the operand automata N(R) and N(S) before wiring them (for instance, building 00 requires two separate copies of N(0) so linking the first accept to the second start does not loop back and accept 0⁺ (one or more 0s)): for union R|S, add a new start with λ-edges into both starts and a new accept with λ-edges from both accepts; for concatenation RS, link N(R)'s accept to N(S)'s start with a λ-edge; and for star R*, add a new start and new accept with λ-edges from new start to N(R)'s start and directly to new accept, plus λ-edges from N(R)'s accept back to N(R)'s start and forward to new accept.

## Watch Out

Leaving a symbol transition out of a DFA state (or drawing two arrows with the same symbol from one state), which turns the machine into an NFA rather than a valid DFA: whenever a forbidden prefix must stay rejected forever, route every invalid symbol into an explicit rejecting trap state that loops to itself on every symbol in Σ.

## Diagrams

![NFA accepting strings ending in 01](./assets/diagrams/finite-automata-and-regular-languages-picture-1.svg)

## Connections

- **Interactive lesson:** [Finite automata and regular languages on Quarry School](https://quarry.school/courses/discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages/)
- **Full CC BY 4.0 Markdown:** [Quarry Courses](https://github.com/framerslab/quarry-courses/blob/master/weaves/discrete-mathematics/graphs-trees-and-automata/finite-automata-and-regular-languages.md)
- **Previous in unit:** [Planarity, coloring, and matching](./planarity-coloring-and-matching.md)
- **Builds on:** [Pigeonhole and inclusion-exclusion](../../discrete-mathematics/combinatorics-recurrences-and-probability/pigeonhole-and-inclusion-exclusion.md) — Applying the pigeonhole principle to prove finite automata cannot recognize {0^{n}1^{n}}
- **Builds on:** [Sets, operations, and power sets](../../discrete-mathematics/sets-functions-and-relations/sets-operations-and-power-sets.md) — Constructing DFA states from the power set P(Q) of NFA states in subset construction
- **Builds on:** [Follow a process through its states](../../computer-science-foundations/operating-systems/follow-a-process-through-its-states.md) — Formalizing finite state-transition models as deterministic and nondeterministic finite automata
