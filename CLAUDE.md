# CLAUDE.md

Guidance for Claude Code (or any agent) working in this repo.

## HARD RULE: SKILL.md files are synced, never hand-edited

Every `SKILL.md` in this repo (`skills/andi-web-search/SKILL.md`,
`plugins/andi/skills/andi-web-search/SKILL.md`,
`codex/skills/andi-web-search/SKILL.md`) is a byte-for-byte mirror of the hosted skill at
`https://api.andiai.com/.well-known/skills/andi-web-search/SKILL.md`. That URL is served
by the hosted skill in `the hosted skill` — the single
source of truth.

- To change skill content: edit the hosted skill in the hosted skill, ship it, then run
  `npm run sync-skill` here and commit the result.
- Never edit a `SKILL.md` in this repo directly — the next sync overwrites it, and CI
  (`.github/workflows/sync-check.yml`) fails on drift in the meantime.
- `scripts/sync-skill.mjs` is the only writer. `--check` mode (used by CI) diffs without
  writing and exits non-zero on drift.

## Repo purpose

This repo is the GitHub-distribution wrapper around one already-live hosted skill — a
marketplace/plugin/installer surface, not a place where new skill content originates.
Everything else in the repo (marketplace.json, plugin manifests, .mcp.json configs,
listing drafts) can be edited normally.

## Git discipline

- Never run `git add` / `git commit` / `git push` without the user's explicit word in
  their most recent message.
- Commits go directly on `main` (or whatever the current branch is) — never create a new
  branch unless explicitly asked.
- No `Co-Authored-By` lines in commit messages.
- New Andi repos live under `github.com/andisearch`, never a personal account.

## Versioning

Bump the **patch** version only (`x.x.N`, in `VERSION` and `package.json`) unless the
user explicitly asks for a minor/major bump.

## Listing drafts

`docs/listings/` holds draft-only submission copy (Claude Code community marketplace,
Codex listing, etc.) for the maintainer to review and submit by hand from their own
accounts. Nothing in that directory is ever submitted by an agent — drafting only.
