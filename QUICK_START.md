# Quarry Codex Quick Start

## 🚀 Run Initial Catalog (First Time)

```bash
cd apps/codex
npm install
npm run index -- --validate
```

**Output:** `codex-index.json` and `codex-report.json` generated

---

## 🔄 Trigger Full Re-Catalog

### Option A: GitHub Actions (Simplest)

```bash
gh workflow run auto-index.yml --repo framerslab/codex
```

Or click "Run workflow" at:  
https://github.com/framerslab/codex/actions/workflows/auto-index.yml

The run builds the index from master and opens or updates the pull request from `ci/codex-index`; the index reaches master when that pull request lands. It does not stop on validation errors: run `npm run index -- --validate` first to see them, or use Option B, which does.

### Option B: Local Script with PR

```bash
cd apps/codex
./scripts/retrigger-full-catalog.sh
```

Creates a PR for review. With `AUTO_CATALOG_LAND=true` (or `--land`) the PR gets the `landing` label; it lands after its review comments are read.

---

## 🔑 Required GitHub Secrets

```bash
GH_PAT=ghp_...                    # The changelog's reads and the inbox categorizer's PRs and issues
OPENAI_API_KEY=sk-...            # Optional: the AI block enhancement (by hand) and the inbox categorizer (each inbox note)
```

---

## 💰 Cost Breakdown

| Feature | Cost | When |
|---------|------|------|
| Static NLP indexing | $0 | Every PR, every re-catalog |
| AI block enhancement | Up to its `max_cost` input (5.00 US dollars when left out) a run | Only on a run someone starts |
| Inbox categorization | One model call a note, with no cost cap, when `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` is set; $0 without either (static NLP) | Each push to master that adds a note under `weaves/inbox/` |
| Full re-catalog (100 files) | $0 | By hand |

**Default setup: $0/month** with no model key set. With a key, the inbox categorizer calls a model for each note added under `weaves/inbox/`, and the AI block enhancement calls one on a run someone starts; no workflow calls a model on a PR unless someone labels it `ai-enhance`.

---

## 📝 How It Works

1. **PR Opened** → Test Suite and rename-guard run (free), and the review bots comment
2. **Review comments read, answered and resolved** → A maintainer labels it `landing` and merges it
3. **On merge** → `auto-index.yml` rebuilds the index (free) and opens or updates the pull request from `ci/codex-index`
4. **That pull request lands** → The new index is on master, where frame.dev reads it

---

## 🎯 Landing Control

**Nothing merges a PR automatically.** A PR is merged after its reviews and comments are read, fixed or answered and its threads resolved.

**Label re-catalog PRs for landing:**
```bash
# In the shell that runs the re-catalog script
AUTO_CATALOG_LAND=true ./scripts/retrigger-full-catalog.sh
```

The `landing` label marks a PR whose checks and guards passed; a maintainer lands it after the comment pass.

---

## 📚 Full Documentation

- **[README.md](./README.md)** - Overview, workflows, and ecosystem guide
- **[openquarry-architecture.md](./docs/openquarry-architecture.md)** - OpenQuarry four-tier architecture (`fabric` / `weave` / `loom` / `thread`)
- **[schema-reference.md](./docs/schema-reference.md)** - Weave, loom, thread, and catalogue schema reference
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Contributor workflow and quality guidelines

---

*Quarry Codex: The OS for humans, the codex of humanity.*

