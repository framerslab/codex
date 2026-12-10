---
id: openquarry-architecture-overview
slug: openquarry-architecture
title: OpenQuarry Architecture Overview
summary: Comprehensive guide to OpenQuarry's knowledge infrastructure, explaining how Fabrics, Weaves, Looms, and Threads work together to create the foundation for Quarry Codex
version: 1.0.0
contentType: markdown
difficulty: intermediate
taxonomy:
  subjects:
    - technology
    - ai
    - knowledge
  topics:
    - architecture
    - getting-started
tags: [openquarry, architecture, knowledge-graph, fabric, weave, loom, thread]
relationships:
  references:
    - quarry-codex-intro
    - schema-reference
  seeAlso:
    - https://openquarry.dev
    - https://quarry.school
    - https://frame.dev
publishing:
  created: 2025-01-15T00:00:00Z
  updated: 2026-12-10T00:00:00Z
  status: published
---

# OpenQuarry Architecture Overview

OpenQuarry is the open knowledge format and infrastructure that powers Quarry School, Quarry Codex, and Frame.dev. It provides a structured, AI-native way to organize, store, and retrieve humanity's knowledge.

## Core Concepts

### The Four-Tier Hierarchy

OpenQuarry organizes knowledge using four fundamental primitives:

**Fabric** - A collection of weaves
- The highest level of organization
- Represents an entire knowledge repository or ecosystem
- Example: Frame Codex itself is a fabric
- Contains multiple weaves that are conceptually related but independent

**Thread** - The atomic unit of knowledge
- A single document, image, dataset, or media file
- Contains rich metadata for categorization and discovery
- Can reference other threads within the same weave
- Immutable once published (new versions create new threads)

**Loom** - A curated collection of related threads
- Groups threads by topic, theme, or learning path
- Defines ordering (sequential, hierarchical, or network)
- Provides context and relationships between threads
- Acts as a module or chapter in the knowledge base

**Weave** - A complete universe of knowledge
- Self-contained collection with no external dependencies
- Represents a domain, project, or knowledge area
- No relationships exist between different weaves
- Think of it as a separate universe or dimension

### Why This Structure?

The Fabric/Weave/Loom/Thread architecture solves several key problems:

1. **Isolation**: Weaves are completely independent, preventing knowledge pollution
2. **Scalability**: Each weave can grow infinitely without affecting others
3. **Clarity**: Clear boundaries make it obvious where knowledge belongs
4. **Versioning**: Threads are immutable, making version control natural
5. **AI-Friendly**: Structured metadata enables semantic search and RAG
6. **Fabric-Scope Reasoning**: A single Fabric view allows cross-weave synthesis while preserving provenance

### Superintelligence at Fabric Scope

While weaves remain isolated for organization and provenance, analysis at the **Fabric** level permits traversal
across weaves for:

- Cross-domain retrieval and context assembly
- Whole-of-corpus synthesis and summarization
- Global topic maps and knowledge graphs

Fabric-level queries always preserve original weave/loom/thread provenance. OpenQuarry uses this fabric view to let
agents and superintelligence move seamlessly across domains while still understanding exactly where every fact came from.

## How It Works

### Knowledge Flow

```
Fabric (Repository)
  └── Weave (Universe / Course)
        └── Loom (Collection / Unit / any subdirectory)
              ├── Thread (Markdown file)
              ├── Thread (Markdown file)
              └── Loom (Nested subdirectory)
                    └── Thread (Markdown file)
```

### Example: Course Weave

```yaml
# weaves/college-algebra/weave.yaml
slug: college-algebra
title: College Algebra
kind: course
description: Functions, equations, graphs, and algebraic modeling
```

This weave contains looms (units) for:
- Power functions and polynomial functions
- Graphs of polynomial functions
- Exponential and logarithmic functions
- Rational functions

💡 **Physical layout**: Loosely structured folders — no nested prefix folders are required.

```
weaves/college-algebra/
├── weave.yaml
├── power-functions-and-polynomial-functions/
│   ├── loom.yaml
│   └── polynomial-vocabulary.md
└── exponential-functions/
    ├── loom.yaml
    └── compound-interest.md
```

Each folder inside a weave is treated as a loom, and every markdown file (at any depth) is a thread that can reference other threads.

### Hierarchical Topic Structure (Editorial Guidance)

**Folder depth guides topic specificity.** Keep folder-based browsing and frontmatter `taxonomy.topics` aligned by narrowing topics as you nest content deeper:

> **Editorial convention:** Treat subfolders as subtopics of their parent folder, and write more specific `taxonomy.topics` values in deeper folders. Folder structure drives directory browsing, while `taxonomy.topics` drives frontmatter taxonomy; the indexer merges declared and detected topics separately and does not enforce a path-to-topic check.

#### How It Works

```
weaves/technology/                     # Topic: technology (broad)
├── programming/                       # Topic: programming (more specific)
│   ├── python/                        # Topic: python (even more specific)
│   │   └── async/                     # Topic: async-python (most specific)
│   │       └── coroutines.md          # Thread about Python coroutines
│   └── rust/                          # Topic: rust (sibling to python)
│       └── memory-safety.md
└── infrastructure/                    # Topic: infrastructure (sibling to programming)
    └── kubernetes/
        └── networking.md
```

**The hierarchy implies:**
- `programming/` is a subtopic of `technology/`
- `python/` is a subtopic of `programming/`
- `async/` is a subtopic of `python/`
- Content placed in `async/` should focus on async Python rather than general async concepts

#### Topics vs Tags: The Critical Distinction

| Aspect | **Topics** (Hierarchical) | **Tags** (Independent) |
|--------|---------------------------|------------------------|
| Structure | Tree-like, parent-child | Flat, no hierarchy |
| Inheritance | Child topics MUST narrow parent scope | No inheritance |
| Sharing | Cannot share across unrelated branches | Can share across ANY level |
| Purpose | Determines WHERE content lives | Describes WHAT content covers |
| Example | `programming > python > async` | `best-practices`, `tutorial`, `advanced` |

#### Correct vs Incorrect Examples

✅ **CORRECT** - Topics narrow as depth increases:
```yaml
# File: weaves/technology/programming/python/async/coroutines.md
taxonomy:
  subjects: [technology]
  topics: [async-programming, coroutines]  # Specific to this subloom
tags: [python, best-practices, tutorial]   # Tags can be anything relevant
```

❌ **INCORRECT** - Topics too broad for location:
```yaml
# File: weaves/technology/programming/python/async/coroutines.md
taxonomy:
  subjects: [technology]
  topics: [programming, web-development]  # TOO BROAD! Should be about async
tags: [python]
```

❌ **INCORRECT** - Content doesn't match folder hierarchy:
```yaml
# File: weaves/technology/programming/python/async/kubernetes-networking.md
# WRONG LOCATION! This should be in weaves/technology/infrastructure/kubernetes/
```

#### Why This Matters

1. **AI Navigation**: Folder structure gives readers and models clear parent-child context when browsing
2. **Search Precision**: Specific frontmatter topics keep taxonomy filters focused
3. **Knowledge Graph**: Consistent nesting aligns directory browsing with frontmatter taxonomy
4. **Editorial Review**: Clear folder conventions make misplaced content easy to spot during review (neither `scripts/auto-index.js` nor `scripts/validate.js` compares `taxonomy.topics` against directory paths)
5. **Learning Paths**: Sequential traversal stays predictable across nested looms

#### Tags Are Free-Form

Unlike topics, **tags have no hierarchy**. A deeply nested thread can share tags with root-level content:

```yaml
# weaves/technology/programming/python/async/coroutines.md
tags: [best-practices, performance, tutorial]

# weaves/technology/overview.md  
tags: [best-practices, getting-started]  # Same "best-practices" tag is fine!
```

Both files share `best-practices` because tags describe cross-cutting concerns, not hierarchical position.

### Metadata Schema

Every thread includes:
- **Identity**: UUID, slug, title
- **Content**: Summary, body, content type
- **Taxonomy**: Subjects, topics, tags
- **Relationships**: Prerequisites, references, related content
- **Publishing**: Dates, status, version

This rich metadata enables:
- Semantic search
- Knowledge graph visualization
- Prerequisite tracking
- Learning path generation
- AI-powered recommendations

## Integration with Frame Codex

Frame Codex is the public manifestation of OpenQuarry's architecture:

1. **Data Layer**: Codex stores all weaves, looms, and threads as files
2. **Index Layer**: Auto-indexing creates searchable metadata
3. **API Layer**: Frame API exposes the knowledge graph
4. **UI Layer**: Frame.dev provides the browsing interface

### For LLMs

The structure is optimized for Large Language Model consumption:

- **Structured metadata** enables precise retrieval
- **Clear relationships** provide context
- **Immutable versions** ensure consistency
- **Rich tagging** improves relevance

LLMs can:
- Navigate the knowledge graph
- Understand prerequisites
- Find related content
- Extract specific information
- Generate summaries

### For Humans

The same structure benefits human users:

- **Browse by topic** through looms
- **Follow learning paths** with ordered threads
- **Discover connections** via relationships
- **Search semantically** using natural language
- **Track versions** to see evolution

## Technical Implementation

### Storage

- **GitHub**: Primary storage as markdown and YAML files
- **Git**: Version control for all content
- **Raw URLs**: Direct access to any thread

### Indexing

- **Auto-indexing**: NLP-powered categorization on every commit
- **TF-IDF**: Keyword extraction for search
- **Validation**: Quality checks before merging
- **Relationships**: Automatic link discovery

### Access

- **GitHub API**: Dynamic folder browsing
- **Raw Content**: Direct file fetching
- **Search Index**: Pre-built JSON for client-side search
- **Frame API**: Structured queries with relationships

## Roadmap

Future enhancements planned:

1. **LLM-Powered QC**: Automated quality control using our own models
2. **Smart Suggestions**: AI-generated metadata improvements
3. **Auto-Relationships**: Discover connections between threads
4. **Translation**: Multi-language support with auto-translation
5. **Embeddings**: Vector search for semantic similarity

These features will be powered by Frame's independent LLM service, not third-party APIs, ensuring privacy and control.

## Contributing

When you contribute to Frame Codex, you're adding to this knowledge infrastructure:

1. **Choose a weave** - Or create a new one
2. **Find or create a loom** - Group related content
3. **Add your thread** - Follow the schema
4. **Let automation help** - Auto-tagging and validation

The system will:
- Suggest appropriate tags
- Validate your metadata
- Check for duplicates
- Generate summaries if needed
- Ensure schema compliance

## Learn More

- [Schema Reference](./schema-reference.md)
- [Contributing Guide](../CONTRIBUTING.md)
- [Quarry School](https://quarry.school)
- [OpenQuarry](https://openquarry.dev)
