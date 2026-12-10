<div align="center">
  <a href="https://frame.dev" target="_blank" rel="noopener">
    <img src="./assets/quarry-logo-dark.svg" alt="Quarry by Frame.dev" width="280">
  </a>

# Quarry Codex

**Humanity's knowledge, distilled.** Short notes and 1-to-1 Simple Editions mirrored from [Quarry School](https://quarry.school) in plain OpenQuarry Markdown, for people and for language models.

<p align="center">
  <a href="https://quarry.school">Quarry School (Live)</a> ·
  <a href="https://github.com/framerslab/quarry-courses">Quarry Courses (Live)</a> ·
  <a href="https://openquarry.dev">OpenQuarry Format (Live)</a> ·
  <a href="https://quarry.space">Quarry Space (Coming Soon — Q2 2027)</a>
</p>

For full interactive lessons, diagrams, audio, and practice, visit [Quarry School](https://quarry.school). Full CC BY 4.0 Markdown course files live in [quarry-courses](https://github.com/framerslab/quarry-courses).

*The OS for humans, the codex of humanity.*

[![GitHub](https://img.shields.io/badge/GitHub-framerslab%2Fcodex-black?logo=github)](https://github.com/framerslab/codex)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![OpenQuarry](https://img.shields.io/badge/Format-OpenQuarry-purple)](https://openquarry.dev)
[![Build](https://img.shields.io/github/actions/workflow/status/framerslab/codex/auto-index.yml?label=Index)](https://github.com/framerslab/codex/actions)
[![Test Suite](https://img.shields.io/github/actions/workflow/status/framerslab/codex/test.yml?label=Tests)](https://github.com/framerslab/codex/actions/workflows/test.yml)

<!-- CI keeps these four current. On each push to master that runs the Test Suite workflow, its Unit Tests job writes
one shields.io endpoint file per badge from that run (scripts/badges/write-badge-json.js), and its Update Badges job
puts the files on the badges branch, never in a commit to master. The images read them through jsDelivr, because
shields.io refuses github.com addresses. jsDelivr keeps a branch's files for up to 12 hours, so the job purges each
file after it writes. Coverage is line coverage, rounded down. Nothing here is a typed number. -->

[![Tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fframerslab%2Fcodex%40badges%2Ftests.json)](https://github.com/framerslab/codex/actions/workflows/test.yml?query=branch%3Amaster)
[![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fframerslab%2Fcodex%40badges%2Fcoverage.json)](https://github.com/framerslab/codex/actions/workflows/test.yml?query=branch%3Amaster)
[![Version](https://img.shields.io/endpoint?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fframerslab%2Fcodex%40badges%2Fversion.json)](package.json)
[![Licence](https://img.shields.io/endpoint?url=https%3A%2F%2Fcdn.jsdelivr.net%2Fgh%2Fframerslab%2Fcodex%40badges%2Flicence.json)](LICENSE)

[Quarry School](https://quarry.school) • [OpenQuarry](https://openquarry.dev) • [Quarry Space (Q2 2027)](https://quarry.space) • [Architecture](docs/openquarry-architecture.md) • [Schema](docs/schema-reference.md) • [Contributing](CONTRIBUTING.md) • [Quick Start](QUICK_START.md) • [Discord](https://wilds.ai/discord)

</div>

---

## Overview

This repository holds **Quarry Codex**, mirroring Quarry School's CC BY 4.0 admitted courses 1-to-1 in [OpenQuarry](https://openquarry.dev) Markdown (`fabric.yaml`, `catalogue.yaml`, `codex-connections.json`, and `weaves/<course>/<unit>/<lesson>.md`), free to reuse under CC BY 4.0.

- **1-to-1 Weave Hierarchy & Connections** — Every admitted Quarry School course is a `weave` (`weave.yaml`), every unit is a `loom` (`loom.yaml`), and every lesson is a `thread` (`*.md`) carrying full prerequisite, parallel-course, and lesson-to-lesson connections (`relationships` + `codex-connections.json`).
- **Automated Simple Editions Sync** — On every green Quarry School release, `.github/workflows/codex-sync.yml` builds and validates this tree with `openquarry check` and opens a sync PR (`ci/sync-quarry-school`). Units with signed passing `*.simple.json` files publish as full **Simple Editions**; admitted units awaiting simple versions publish as concise **Distilled Summaries** and upgrade automatically as soon as their simple versions finalize.
- **Legacy Archive** — Legacy personal weaves (`deprecated/codex-legacy/`) and internal legacy docs (`deprecated/docs/`) are preserved with SHA-256 manifests in private `framerslab/codex-internal`.
- **LLM + Human Friendly** — YAML frontmatter, OpenQuarry schema compliance, deterministic UUIDs, and automated NLP indexing (`auto-index.yml`).

**📚 Browse the knowledge weaves:** All synced course weaves live in [`/weaves`](./weaves), with full cross-course graph data in [`codex-connections.json`](./codex-connections.json).

### The Quarry Ecosystem

| Product | Destination | Role | Status |
|---|---|---|---|
| **Quarry School** | [quarry.school](https://quarry.school) | Free interactive courses, diagrams, audio, and practice | Live |
| **Quarry Codex** | [framerslab/codex](https://github.com/framerslab/codex) (this repository) | 1-to-1 Simple Editions and connected knowledge graph synced from Quarry School on release | Live |
| **Quarry Courses** | [framerslab/quarry-courses](https://github.com/framerslab/quarry-courses) | Full CC BY 4.0 OpenQuarry Markdown source for Quarry School's courses | Live |
| **OpenQuarry** | [openquarry.dev](https://openquarry.dev) · [framerslab/openquarry](https://github.com/framerslab/openquarry) | Open Markdown schema (`fabric`/`weave`/`loom`/`thread`) & CLI validator | Live |
| **Quarry Space** | [quarry.space](https://quarry.space) | Self-organizing, offline-first personal notes app built on OpenQuarry | **Coming Soon — Q2 2027** |

**Schema**: Quarry Codex follows the [OpenQuarry format](schema/) for fabrics, weaves, looms, and threads. Looms are inferred from folders inside each weave, and threads are Markdown files at any depth within a weave.
Thread frontmatter supports both `extractiveSummary` (deterministic NLP) and `aiSummary` (LLM) fields, plus a `notes` array for short bullet annotations that surface inside the viewer.

## 🔄 Automated Indexing Workflow

Quarry Codex uses a **hybrid NLP + LLM approach** with smart caching and manual override options:

### Static NLP Tools (Always On, No API Keys Required)

1. **TF-IDF Analysis** - Extracts keywords based on term frequency and inverse document frequency
2. **N-gram Extraction** - Identifies multi-word phrases and technical terms
3. **Vocabulary Matching** - Auto-tags content using controlled vocabulary from `tags/index.yaml`
4. **Schema Validation** - Ensures compliance with OpenQuarry schema (fabric/weave/loom/thread structure with organic folders)
5. **Duplicate Detection** - Catches near-duplicate content using fuzzy matching
6. **Content Quality** - Minimum length, forbidden patterns (lorem ipsum, TODO)

### Optional LLM Enhancement (API Key Required)

No workflow calls a model on a PR unless someone labels it `ai-enhance`. With a model key set, one runs in these places:

1. **Block Tags and Summaries** - `ai-enhance-blocks.yml` refines the block tags and summaries in `weaves/`, by hand (one PR from `ci/ai-enhance-blocks`) or on a PR from this repository's own branch labelled `ai-enhance`, and stops when its spend reaches its `max_cost` input (5.00 US dollars when left out)
2. **Inbox Categorization** - `auto-categorize-inbox.yml` asks a model first (`ANTHROPIC_API_KEY`, then `OPENAI_API_KEY`) where to file each note pushed to master under `weaves/inbox/`, with no cost cap, and uses static NLP when neither key is set
3. **Quality Analysis** - `npm run ai-enhance -- --files "<file>"` (`scripts/ai-enhance.js`) runs on your machine with `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`: a quality score and completeness, and suggested metadata, tags, difficulty and structure; `AI_PROVIDER=disabled` skips the model

### GitHub Actions Workflows

```mermaid
graph TD
    A[PR into master] --> B[Test Suite and rename-guard]
    B -->|Fail| C[Cannot merge]
    B -->|Pass| D[Review comments read, answered and resolved]
    D --> E[Labelled landing]
    E --> F[Merged into master]
    F -->|weaves/, scripts/ or schema/ changed| G[Build and Publish Codex Index]
    G --> H[PR from ci/codex-index]
    H -->|Its checks pass| E
```

**Workflows**:
- `.github/workflows/auto-index.yml` - Builds the index (static NLP) when a push changes `weaves/`, `scripts/` or `schema/`, and on master opens or updates one PR from `ci/codex-index` with it, opened with `FRAMERS_BUMP_TOKEN` so its checks run; master is protected, so nothing pushes the index there
- `.github/workflows/auto-categorize-inbox.yml` - Moves inbox files to their suggested place in a PR, labelled `landing` at 70 percent confidence or more
- `.github/workflows/landing-follows-the-base.yml` - Takes the `landing` label off a PR whose base changes, since its guards ran against the old base
- `.github/workflows/changelog.yml` - Weekly history of the commits and of the issues and PRs (git + GitHub API) in `codex-history/`, through one PR from `ci/changelog` opened with `FRAMERS_BUMP_TOKEN` so its checks run
- `.github/workflows/ai-enhance-blocks.yml` - Refines block tags with a model, by hand (one PR from `ci/ai-enhance-blocks`) or on a PR labelled `ai-enhance` (one commit pushed to that PR), both with `FRAMERS_BUMP_TOKEN` so the checks run
- `.github/workflows/test.yml` - Runs validation suite (no API keys)
- `.github/workflows/bump-framers-deps.yml` - Weekly pull request that moves the `@framers/*` dependencies to their newest npm versions, opened with `FRAMERS_BUMP_TOKEN` so its checks run
- `.github/workflows/landing-follows-the-bump-checks.yml` - Labels the PRs the bump, the index publish, the changelog and the AI block enhancement open `landing` once a PR's Test Suite and rename-guard pass on its head, and keeps the label off a head they have not passed

### Manual Overrides & Controls

You have full control over automation:

```yaml
# In the environment of the scripts you run; no workflow reads these
SQL_CACHE_DISABLED=true          # Force full re-index (bypass cache)
AI_PROVIDER=disabled             # Call no model
```

No workflow merges a pull request or turns on GitHub's auto-merge: a PR is merged after its reviews and comments are read, fixed or answered and its threads resolved. A workflow whose checks and guards pass adds the `landing` label and one comment instead. The re-catalog script does the same for its PR when `AUTO_CATALOG_LAND=true` is in its environment (see [QUICK_START.md](QUICK_START.md)).

**Per-file overrides** (in frontmatter):
```yaml
---
skip_ai: true        # Exclude this file from AI analysis
skip_index: true     # Don't include in search index
manual_tags: true    # Don't auto-suggest tags
---
```

**Gitignore patterns**: Add paths to `.gitignore` or `scripts/auto-index.js` → `IGNORED_PATTERNS` array.

## 🏷️ Block Tagging

Quarry Codex supports **block-level tagging** for granular content discovery. Every paragraph, heading, code block, and list can have associated tags.

### Inline Tags (Recommended)

Add tags directly in your markdown using `#hashtag` syntax:

```markdown
This section covers React hooks for state management. #react #hooks #frontend

## Custom Hooks #advanced

Building reusable hooks is essential for #clean-code and #maintainability.
```

**Rules:**
- Must start with a letter: `#react` ✓, `#123` ✗
- Can contain letters, numbers, hyphens, underscores, slashes: `#web/javascript` ✓
- Case-insensitive (normalized to lowercase): `#React` → `react`
- Reserved patterns skipped: `#h1` - `#h6` (markdown headings)

**Inline tags get 100% confidence** and always appear in the final index.

### Automatic NLP Tags

In addition to inline tags, the Codex pipeline automatically suggests tags using:

1. **Vocabulary Matching** - From `tags/index.yaml` controlled vocabulary
2. **TF-IDF Extraction** - Statistically significant terms
3. **Document Propagation** - Inherits relevant tags from document metadata

Suggested tags with **≥50% confidence are auto-confirmed** during index build.

### Tag Sources & Colors

| Source | Confidence | Color | Description |
|--------|------------|-------|-------------|
| `inline` | 100% | Blue | Explicit `#hashtag` in content |
| `user` | 100% | Emerald | Manually confirmed by contributor |
| `nlp` | 30-85% | Cyan | Vocabulary + TF-IDF extraction |
| `llm` | 50-95% | Violet | AI-suggested (optional) |
| `existing` | 35-75% | Emerald | Propagated from document tags |

### CLI Commands

```bash
# Process blocks and calculate worthiness
node scripts/block-processor.js --all

# Build the blocks index (includes auto-confirm)
npm run build:index

# View block stats
cat codex-blocks.json | jq '.stats'
```

### Consuming `codex-blocks.json`

CI builds and publishes the compiled block index at the repository root:

- Raw URL: `https://raw.githubusercontent.com/framerslab/codex/master/codex-blocks.json`
- Top-level fields: `generatedAt`, `version`, `stats`, `tagIndex`, and `strands` (published JSON keys keep their existing names for downstream compatibility).

```javascript
const response = await fetch(
  'https://raw.githubusercontent.com/framerslab/codex/master/codex-blocks.json'
);
if (!response.ok) {
  throw new Error(`Failed to fetch block index: ${response.status} ${response.statusText}`);
}
const blockIndex = await response.json();

// Resolve a tagIndex hit to its block entry using published field names
const hits = blockIndex.tagIndex['functions'] ?? [];
const resolved = hits.map(({ strandPath, blockId, confidence }) => {
  const entry = blockIndex.strands[strandPath];
  const block = entry?.blocks.find((b) => b.id === blockId);
  return { path: strandPath, title: entry?.title, confidence, block };
});
```

See [OpenQuarry Architecture](docs/openquarry-architecture.md) and [Schema Reference](docs/schema-reference.md) for format details.

## Architecture

The Codex uses the OpenQuarry four-tier knowledge hierarchy:

- **Fabric** - Collection of weaves (Quarry Codex itself is a fabric containing multiple knowledge universes)
- **Weave** - Complete knowledge universe with no cross-weave dependencies (e.g., `weaves/technology/`, `weaves/science/`)
- **Loom** - Any subdirectory inside a weave, curated collection of related threads (topic/module, auto-detected from folder structure)
- **Thread** - Atomic knowledge unit (individual markdown file at any depth within its weave)

### SQL Cache Layer

Quarry Codex uses [@framers/sql-storage-adapter](https://github.com/framerslab/sql-storage-adapter) for intelligent caching:

**CI/GitHub Actions (better-sqlite3):**
- Stores file metadata, SHA hashes, and analysis results in `.cache/codex.db`
- Only re-processes files that have changed (SHA comparison)
- Reduces indexing time from ~30s to ~2-5s on typical PRs (85-95% speedup)
- Cache persists across workflow runs via GitHub Actions cache

**Browser (IndexedDB via Frame.dev Codex UI):**
- Caches fetched Codex threads locally for faster reloads
- SQL-backed cache lives entirely in your browser (IndexedDB/sql.js), never on Frame.dev servers
- No secrets or tokens are ever stored in this cache—only public markdown content
- Quota: 50MB–1GB+ depending on browser

**Performance:**
- First run: ~30s (full analysis, populates cache)
- Subsequent runs: ~2-5s (diff only, 85-95% cache hit rate)
- Storage: ~500KB-2MB for 100 files

**Configuration:**
```bash
SQL_CACHE_DISABLED=true  # Disable SQL caching (falls back to full indexing)
```

### Search Data (BM25 + Semantic Embeddings)

After building the main index, generate the search artifacts consumed by `frame.dev/codex`:

```bash
npm run index           # builds codex-index.json
npm run build:search    # builds codex-search.json (BM25 + MiniLM embeddings)
```

`codex-search.json` contains:

- **BM25 postings** for every token of each thread's whole text, read from its file (term frequency per thread)
- **Document metadata** (path, title, summary, weave/loom, doc length)
- **Packed Float32 embeddings** (MiniLM-L6-v2, mean pooled, normalized) stored as base64

These assets are completely static, so they can be hosted on GitHub Pages or any CDN. Frame.dev downloads them once and performs all ranking + semantic re-ranking in the browser (no server calls, no API keys).

## Repository Structure

```
codex/
├── fabric.yaml         # OpenQuarry fabric manifest
├── catalogue.yaml      # Course catalogue and subject tree
├── schema/             # JSON/YAML schemas for validation
│   ├── fabric.schema.yaml
│   ├── catalogue.schema.yaml
│   ├── weave.schema.yaml
│   ├── loom.schema.yaml
│   └── thread.schema.yaml
├── tags/               # Controlled vocabulary
│   └── index.yaml      # Subjects, topics, subtopics
├── weaves/             # Knowledge universes (each top-level folder = weave)
│   ├── college-algebra/
│   │   ├── weave.yaml
│   │   └── exponential-functions/         # Loom (folder) inferred automatically
│   │       ├── loom.yaml
│   │       └── compound-interest.md       # Thread (lesson)
│   └── ...
├── docs/               # Architecture, schema reference & static assets
│   ├── openquarry-architecture.md
│   ├── schema-reference.md
│   ├── logos/
│   └── assets/
├── scripts/            # Build and utility scripts
│   └── build-index.mjs
└── index.json          # Generated search index (weaves/ only)
```

## Usage

### For AI/LLM Integration

Frame.dev and OpenQuarry consume this content via:

1. **GitHub API** - Dynamic folder browsing
2. **Raw URLs** - Direct content fetching
3. **Index File** - Pre-compiled `index.json` for search

```javascript
// Example: Fetch a lesson thread (file inside a course weave)
const response = await fetch(
  'https://raw.githubusercontent.com/framerslab/codex/master/weaves/college-algebra/exponential-functions/compound-interest.md'
);
if (!response.ok) {
  throw new Error(`Failed to fetch lesson: ${response.status} ${response.statusText}`);
}
const content = await response.text();
```

### Browsing Quarry Codex Across the Ecosystem

- **Interactive lessons & practice:** [Quarry School](https://quarry.school) (`quarry.school`)
- **Open schema & validator CLI:** [OpenQuarry](https://openquarry.dev) (`openquarry.dev`)
- **Personal offline-first viewer & workspace:** [Quarry Space](https://quarry.space) — **Coming Soon (Q2 2027)**

- **Browse**: Tree + outline view with weave/loom/thread badges
- **Search**: NLP-enhanced client-side search (names + content, typo-tolerant)
- **Bookmarks & History**: Stored locally in your browser
- **Contribution Modal**: AI-assisted PR creation with optional GitHub PAT

> Privacy: Quarry stores bookmarks, history, preferences, and SQL cache **only in your browser**.
> GitHub Personal Access Tokens (PATs), if you choose to provide one, are held only in memory while the contribution modal is open and are sent directly to GitHub—never to any Frame.dev backend and never written to localStorage/IndexedDB/SQL.

### Pointing Quarry at Your Own Repository

You can reuse Quarry to render *any* GitHub-hosted Codex-style repository:

1. **Fork `framerslab/frame.dev`**
2. In the `apps/frame.dev` app, configure the Codex repo via environment variables:

   ```bash
   # .env.local
   NEXT_PUBLIC_CODEX_REPO_OWNER=your-github-username-or-org
   NEXT_PUBLIC_CODEX_REPO_NAME=your-codex-repo
   NEXT_PUBLIC_CODEX_REPO_BRANCH=main
   ```

3. The viewer reads these in `components/codex/constants.ts` (`REPO_CONFIG`) and will render your repository instead of `framerslab/codex`.
4. Deploy your fork (e.g., Vercel, Netlify, GitHub Pages) and you now have a hosted Codex UI for your own knowledge fabric.

### Building the Index

```bash
# Install dependencies
npm install

# Generate search index with auto-categorization
npm run index

# Build lightweight index (original)
npm run build:index

# Validate all schemas and content
npm run validate

# Check for duplicate content
npm run check-duplicates
```

## Contributing

We welcome contributions! Our automated systems help ensure quality:

> Important: Only submit content you own or have permission to publish under a permissive license (CC-BY-4.0 or compatible). Do not submit proprietary or copyrighted material without explicit written permission.

### Quick Start
1. Fork this repository
2. Generate a template: `npm run generate-template -- "Your Title"`
3. Add your content following the schema
4. Validate: `npm run validate`
5. Submit a PR using our template

### Automated Features
- **Auto-Indexing**: NLP-powered categorization (TF-IDF, n-grams) - **No API keys needed**
- **Auto-Tagging**: Smart tag suggestions via vocabulary matching
- **Validation**: Quality assurance checks (schema, content, duplicates)
- **Checks**: Test Suite and rename-guard run on every PR, and master's protection requires them
- **Review**: The review bots comment on every PR; a maintainer labels it `landing` once its review comments are read, answered and resolved, and it lands then

### Quality Standards
- Minimum 100 characters of meaningful content  
- No placeholder text (lorem ipsum, TODO, FIXME)  
- Complete metadata (title, summary, tags)  
- Valid schema compliance  
- Proper categorization  

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## GitHub Secrets (For Maintainers)

### Required Secrets

Add these to repository settings → Secrets and variables → Actions:

```bash
# The changelog's reads of issues and PRs, and the PRs and issues the inbox categorizer opens
GH_PAT=ghp_xxxxxxxxxxxxxxxxxxxx
# GitHub Personal Access Token with 'repo' scope
# Create at: https://github.com/settings/tokens/new?scopes=repo

# Optional: the AI block enhancement and the inbox categorizer's model path
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
# Get at: https://platform.openai.com/api-keys
```

### Secret Usage

- **GH_PAT**: Lets the changelog read the issues and PRs it records, and the inbox categorizer open its PRs and issues; no workflow merges a PR
- **FRAMERS_BUMP_TOKEN**: A framerslab organization secret shared with this repository, not a repository secret. The weekly bump, the index publish, the changelog and the AI block enhancement push their branches and open their PRs with it, because a PR a workflow opens or pushes with `GITHUB_TOKEN` gets no CI job; without it each stops at its first step
- **OPENAI_API_KEY**: Optional. The AI block enhancement calls a model with it on a run someone starts, up to its `max_cost` input; the inbox categorizer calls one with it for each note pushed under `weaves/inbox/` when `ANTHROPIC_API_KEY` is not set, with no cost cap. No workflow calls a model on a PR unless someone labels it `ai-enhance`
- **AI_PROVIDER**: Read by the scripts that call a model when they run on your machine; `disabled` skips the model. No workflow reads it

**Note:** The indexer and validator work WITHOUT any API keys. AI enhancement is purely optional for advanced quality analysis.

## Repository Structure

The Codex is organized hierarchically:
- **Weaves**: Complete knowledge universes
- **Looms**: Curated topic collections
- **Threads**: Individual knowledge units

## Integration

This repository is designed to be consumed by:

- **[Frame.dev](https://frame.dev)** - Web viewer interface with GraphQL API support
- **[Quarry](https://quarry.space)** - Personal knowledge management
- **Your Application** - Via REST or GraphQL API

### 🔑 GitHub GraphQL API & Rate Limits

Quarry at [frame.dev/codex](https://frame.dev/codex) uses the GitHub GraphQL API for efficient tree fetching:

**Free for Everyone**:
- No cost to use (GitHub API is free for all public repos)
- Unauth limit: 60 requests/hour
- With PAT (Personal Access Token): 5,000 requests/hour

**Optional: Personal Access Token**:

To improve your rate limits, you can optionally set `GH_PAT` or `NEXT_PUBLIC_GH_PAT` as an environment variable:

1. Create token at [github.com/settings/tokens/new](https://github.com/settings/tokens/new)
2. Required scope: `public_repo` (read public repositories)
3. Set env var: `export GH_PAT=ghp_xxxxxxxxxxxx`
4. The viewer will automatically use it for API calls

**Privacy**: Your PAT (if provided) is used only client-side in your browser for GitHub API calls. It never leaves your machine and is not sent to Frame.dev servers.

**Fallback**: If GraphQL fails or no PAT is provided, the viewer automatically falls back to the REST API.

See [lib/githubGraphql.ts](https://github.com/framerslab/frame.dev/blob/master/apps/frame.dev/lib/githubGraphql.ts) for implementation details.

### 🔒 Privacy & Data Storage

**Client-Side Only**:
- Quarry stores data only in your browser (IndexedDB/localStorage)
- No tracking, analytics, or telemetry
- No data sent to Frame.dev servers
- No cookies (except essential session cookies if you're logged in to GitHub)

**What We Store Locally**:
- Cached index data (for offline access)
- Your bookmarks and reading history (localStorage)
- User preferences (theme, font size, sidebar state)

**What We Don't Store**:
- Personal information
- GitHub tokens (only used in-memory for API calls)
- Browsing history beyond your bookmarks

**GDPR Compliance**: Since we don't collect or store personal data on servers, no GDPR consent is required. All data stays in your browser.

**Clear Your Data**: Use browser dev tools (Application → Storage → Clear) or the "Clear Cache" button in Preferences (coming soon).

## 📄 License

Quarry Codex content is licensed under [CC-BY-4.0](LICENSE), making it free for:
- Commercial use
- Modification
- Distribution
- Private use

With attribution requirement.

[LICENSE](LICENSE) holds the CC BY 4.0 legal code as Creative Commons publishes it. It covers the content the [Overview](#overview) lists: weaves, looms, threads, tags and schemas. It does not cover the code, such as `scripts/`, `lib/`, `tests/` and the workflows in `.github/`.

---

<div align="center">
  <br/>
  
  ### Connect
  
  [Website](https://frame.dev) • [Quarry School](https://quarry.school) • [Quarry](https://frame.dev/quarry) • [Quarry Codex](https://frame.dev/codex/) • [OpenQuarry](https://openquarry.dev) • [Discord](https://wilds.ai/discord) • [GitHub](https://github.com/framerslab)
  
  <br/>
  
  <sub>Building humanity's knowledge repository for the AI age</sub>
</div>