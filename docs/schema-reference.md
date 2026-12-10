---
id: schema-reference-guide
slug: schema-reference
title: OpenQuarry Schema Reference
summary: Complete reference for Fabric, Weave, Loom, Thread, and Catalogue schemas with examples and validation rules
version: 1.0.0
contentType: markdown
difficulty: intermediate
taxonomy:
  subjects:
    - technology
  topics:
    - api-reference
    - architecture
tags: [schema, yaml, validation, openquarry, fabric, weave, loom, thread]
relationships:
  references:
    - openquarry-architecture
publishing:
  created: 2025-01-15T00:00:00Z
  updated: 2026-12-10T00:00:00Z
  status: published
---

# OpenQuarry Schema Reference

This document provides the complete schema reference for all Quarry Codex and OpenQuarry content types (`fabric`, `weave`, `loom`, `thread`, and `catalogue`). The YAML schema files under [`schema/`](../schema/) are the authoritative contract.

## Fabric Schema

A Fabric is the top-level repository or directory containing `weaves/`. Its root manifest (`fabric.yaml`) is optional: a directory or repository holding `weaves/` is a fabric with or without `fabric.yaml`, and a missing manifest reads as version `1`. `.quarry/vault.json` stores per-device app state and is separate from `fabric.yaml`.

Authoritative schema: [`schema/fabric.schema.yaml`](../schema/fabric.schema.yaml).

### Required Fields (when `fabric.yaml` is present)

- `format` (string, const): Must be `openquarry`
- `version` (integer, enum): `1` or `2`
  - `1`: Pre-rename file names (`weave.yaml`, `loom.yaml`, `strand.schema.yaml`, with `looms/` and `strands/` prefix folders accepted)
  - `2`: Thread file names (`thread.schema.yaml`, with `looms/` and `strands/` prefix folders accepted on read)
  - Readers refuse a fabric whose version they do not support.

### Optional Fields

- `name` (string): Display name for the fabric

### Example

```yaml
format: openquarry
name: Quarry Codex
version: 2
```

## Weave Schema

A Weave represents a complete, self-contained universe of knowledge. Authoritative schema: [`schema/weave.schema.yaml`](../schema/weave.schema.yaml).

### Required Fields

- `slug` (string): Unique identifier, lowercase letters, digits, and hyphens (`^[a-z0-9-]+$`)
- `title` (string): Human-readable name (minimum 3 characters)
- `description` (string): Comprehensive description (required by `npm run validate`; optional in `schema/weave.schema.yaml`)

### Optional Fields

- `maintainedBy` (string): Name of person or organization maintaining the weave
- `license` (string): Content license (default: `MIT`)
- `tags` (array): Categorization tags from controlled vocabulary
- `kind` (string): What the weave is, as one lowercase word (`^[a-z][a-z0-9-]*$`). A weave of kind `course` is a course

### Example

```yaml
slug: frame
title: Frame.dev Ecosystem
description: Comprehensive knowledge base for Frame.dev products and infrastructure
maintainedBy: Frame.dev Team
license: MIT
tags:
  - technology
  - ai-infrastructure
  - superintelligence
```

## Loom Schema

A Loom is a curated collection of related threads within a weave. Authoritative schema: [`schema/loom.schema.yaml`](../schema/loom.schema.yaml).

### Required Fields

- `slug` (string): Unique identifier within the weave (`^[a-z0-9-]+$`)
- `title` (string): Display title
- `summary` (string): Brief description (required by `npm run validate`; optional in `schema/loom.schema.yaml`)

### Optional Fields

- `kind` (string): What the loom is, as one lowercase word (`^[a-z][a-z0-9-]*$`). A loom of kind `unit` is a unit of a course
- `tags` (array): Subject tags for categorization
- `ordering` (string, enum): `manual`, `alpha`, `date`, or `weight` (default: `manual` in `schema/loom.schema.yaml`)
  - Note: `scripts/validate.js` checks an older object shape (`ordering.type` / `ordering.items`) and rejects scalar values like `ordering: manual`. Omit optional `ordering` when you want a manifest to pass both `schema/loom.schema.yaml` and `npm run validate`.
- `relationships` (array): Typed links to other looms (`targetSlug`, `type`: `follows`, `parallels`, `contrasts`, `extends`, or `applies`, and `strength` from `0` to `1`)

### Example

```yaml
slug: getting-started
title: Getting Started with Frame
summary: Essential guides and tutorials for new Frame developers
tags:
  - tutorial
  - beginner
```

## Courses and the Catalogue Schema

A course is a weave of kind `course`. Each of its units is a loom of kind `unit`. A lesson, an exercise and an
assessment are threads whose `contentType` is `lesson`, `exercise` or `assessment`. `kind` is optional: a weave or a
loom without it reads as before.

```yaml
# weaves/reading-a-map/weave.yaml
slug: reading-a-map
title: Reading a map
kind: course
description: Read a paper map and plan a short walk with it.
license: MIT
```

```yaml
# weaves/reading-a-map/the-map/loom.yaml
slug: the-map
title: The map
kind: unit
summary: What a map shows and how its scale works.
```

The catalogue is one optional file at the fabric's root, `catalogue.yaml`, described by `schema/catalogue.schema.yaml`.
It groups weaves by subject and records which weave builds on which. It refuses any key it does not name.

The schema states four rules in words, since a JSON Schema cannot hold them. A reader of the record checks them: a
subject id and an entry slug are each listed once, a link names a subject or an entry the record lists, an entry's
`home` is one of its `subjects`, and no chain of `broader` or `requires` links makes a circle.

### Required Fields

- `id` (string): The catalogue's own id, lowercase with hyphens
- `title` (string): The publisher's name for the whole catalogue
- `subjects` (array): The subject tree, in the publisher's order
  - `id` (string): The subject's id
  - `title` (string): The subject's name
  - `broader` (array): The ids of the subjects this one sits under, empty at the top
- `entries` (array): One entry for each weave
  - `slug` (string): The weave's slug
  - `home` (string): The id of the entry's home subject, one of its `subjects`
  - `subjects` (array): The ids of every subject the weave sits under, at least one, each once
  - `requires` (array): The slugs of the entries this one builds on

### Example

```yaml
id: outdoor-skills
title: Outdoor skills
subjects:
  - id: outdoors
    title: Outdoors
    broader: []
  - id: navigation
    title: Navigation
    broader: [outdoors]
entries:
  - slug: reading-a-map
    home: navigation
    subjects: [navigation]
    requires: []
```

## Thread Schema

A Thread is an atomic unit of knowledge - a document, image, or dataset. Authoritative schema: [`schema/thread.schema.yaml`](../schema/thread.schema.yaml).

### Required Fields

- `id` (string): Globally unique identifier (UUID)
- `slug` (string): URL-friendly identifier (`^[a-z0-9-]+$`)
- `title` (string): Display title
- `version` (string): Semantic version (`^\d+\.\d+\.\d+$`, e.g., `1.0.0`)
- `contentType` (enum): Accepted values from `schema/thread.schema.yaml`:
  - Teaching roles: `lesson`, `reference`, `exercise`, `assessment`, `project`, `discussion`, `resource`
  - File kinds: `markdown`, `code`, `data`, `media`

### Optional Fields

- `summary` (string): Deprecated alias retained for backward compatibility; prefer `extractiveSummary`
- `extractiveSummary` (string): Deterministic summary generated by static NLP
- `aiSummary` (string): Optional abstractive summary
- `notes` (array or string): Curated short notes
- `difficulty` (enum or object): `beginner`, `intermediate`, `advanced`, or `expert` (or a difficulty score object)
- `taxonomy` (object): Categorization
  - `subjects` (array): High-level categories
  - `topics` (array): Specific topics (editorial guidance: narrow topics with folder depth; see note below)
- `tags` (array): Freeform tags (independent; can be shared across any level)
- `teaches` (array): Skill IDs this thread teaches
- `requires` (array): Skill IDs this thread assumes a reader already has
- `skills` (array): Learning prerequisites for spiral learning (used for path planning)

> **Topics vs Tags vs Skills**:
> - **Topics** follow a hierarchical editorial convention: narrow frontmatter topics as folder depth increases so taxonomy stays aligned with folder browsing (this is editorial guidance, not an automated check run by the indexer)
> - **Tags** are independent categorization labels describing what the content is *about*
> - **Skills** are prerequisites describing what you need to *know* before reading
>
> See [Hierarchical Topic Structure](./openquarry-architecture.md#hierarchical-topic-structure-editorial-guidance) and [Skills & Spiral Learning](#skills--spiral-learning) below.

- `relationships` (object or array): Connections to other threads (`prerequisites`, `requires`, `references`, `seeAlso`, or a list of typed link objects)
- `publishing` (object): Publication metadata
  - `status` (enum): `draft`, `review`, `published`, `archived`
  - `license` (string): Content license (default: `MIT`)
  - `lastUpdated` (string): Last-updated timestamp

### Example

```yaml
---
id: 550e8400-e29b-41d4-a716-446655440000
slug: openquarry-architecture
title: OpenQuarry Architecture Overview
summary: Comprehensive guide to OpenQuarry's system architecture and design principles
version: 1.2.0
contentType: markdown
difficulty: intermediate
taxonomy:
  subjects:
    - technology
    - ai
  topics:
    - architecture
    - getting-started
tags:
  - openquarry
  - architecture
  - knowledge-graph
skills:
  - typescript
  - yaml
  - git
relationships:
  requires:
    - core-concepts
  references:
    - quarry-codex-intro
    - api-reference
  seeAlso:
    - https://openquarry.dev
    - https://quarry.school
publishing:
  created: 2025-01-15T00:00:00Z
  updated: 2026-12-10T00:00:00Z
  status: published
---

# Your content here...
```

## Validation Rules

### Slug Format

- Lowercase letters, numbers, and hyphens only
- No spaces or special characters
- Must be unique within scope (weave/loom)

### ID Format

- Must be a valid UUID v4
- Globally unique across all threads
- Generate using `npm run generate-template`

### Version Format

- Semantic versioning: `MAJOR.MINOR.PATCH`
- Example: `1.0.0`, `2.1.3`

### Content Requirements

- Minimum 100 characters of meaningful content
- No unfinished sections or test content
- Proper markdown formatting
- Valid YAML frontmatter

## Auto-Generated Metadata

The indexer automatically generates:

- **Keywords**: Extracted using TF-IDF algorithm
- **Phrases**: Common multi-word expressions
- **Subjects**: Matched from controlled vocabulary
- **Topics**: Detected from content analysis
- **Difficulty**: Inferred from language complexity
- **Summary**: Generated if missing

You can override any auto-generated values by specifying them explicitly in your frontmatter.

## Controlled Vocabulary

Tags should use terms from the controlled vocabulary when possible:

### Subjects
- technology, science, philosophy, ai, knowledge, design, security

### Topics
- getting-started, architecture, api-reference, best-practices, troubleshooting, deployment, testing, performance

### Difficulty
- beginner, intermediate, advanced, expert

The indexer will suggest additions to the vocabulary based on frequently occurring terms across documents.

## Validation Commands

```bash
# Validate all content
npm run validate

# Validate specific files
npm run validate -- --files weaves/college-algebra/exponential-functions/compound-interest.md

# Check for duplicates
npm run check-duplicates

# Generate a new thread template
npm run generate-template -- "My New Document"
```

## Skills & Spiral Learning

Skills are a special metadata field designed for the **Spiral Learning Path** feature. Unlike tags (which describe what content is *about*), skills define what a reader needs to *know* before reading.

### Skills vs Tags

| Aspect | Tags | Skills |
|--------|------|--------|
| **Purpose** | Categorization | Prerequisites |
| **Question** | "What is this about?" | "What do I need to know?" |
| **Specificity** | Can be specific or broad | Should be as generalized as possible |
| **Examples** | `react-hooks-tutorial`, `nextjs-routing` | `react`, `javascript`, `typescript` |
| **Use in UI** | Filtering, search, discovery | Learning path calculation |

### Skill Guidelines

1. **Be generalized**: Use `typescript` not `typescript-generics`
2. **Use lowercase**: `react` not `React` or `REACT`
3. **Prefer established terms**: `git` not `version-control-system`
4. **Avoid duplicating tags**: If a tag and skill overlap, prefer the skill

### Common Skills Vocabulary

```yaml
# Programming Languages
- javascript
- typescript
- python
- rust
- go

# Frameworks
- react
- nextjs
- nodejs
- express

# Tools
- git
- docker
- kubernetes
- ci-cd

# Concepts
- state-management
- api-design
- authentication
- testing
```

### How Skills Power Spiral Learning

The spiral learning algorithm uses skills to:

1. **Build prerequisite graphs**: Skills create edges between threads
2. **Calculate learning paths**: Find optimal order to learn topics
3. **Track mastery**: Skills can be marked as "learned" by users
4. **Personalize recommendations**: Suggest content based on skill gaps

### Example: Skills in Action

```yaml
# Advanced thread requiring multiple skills
---
title: Building a Real-time Dashboard
difficulty: advanced
skills:
  - typescript
  - react
  - websockets
  - state-management
tags:
  - dashboard
  - real-time
  - tutorial
---
```

When a user sets this as their "goal" in the Spiral Path, the system:
1. Identifies they need `typescript`, `react`, `websockets`, `state-management`
2. Finds beginner threads that **teach** these skills
3. Builds an optimal learning path from start → goal

### Skill Detection

The auto-indexer attempts to detect skills from content by:
- Matching code blocks to language skills
- Detecting framework imports and usage patterns
- Identifying prerequisite mentions in text

You can always override auto-detected skills in frontmatter.

## Best Practices

1. **Always include required metadata**: Include `id`, `slug`, `title`, `version`, and `contentType`, plus a `summary` or `extractiveSummary` for search
2. **Use UUIDs for IDs**: Generate with `uuidgen` or our template tool
3. **Tag appropriately**: Use controlled vocabulary when possible
4. **Define skills for advanced content**: Help build the learning graph
5. **Link related content**: Build the knowledge graph
6. **Version your content**: Update version on significant changes
7. **Write for both humans and AI**: Clear, structured, comprehensive

## Schema Evolution

Schemas may evolve over time. When they do:

- Old content remains valid
- New fields are optional
- Migration guides are provided
- Validation warns about deprecated fields

## Learn More

- [OpenQuarry Architecture](./openquarry-architecture.md)
- [Contributing Guide](../CONTRIBUTING.md)
- [Auto-Indexing Script](../scripts/auto-index.js)
