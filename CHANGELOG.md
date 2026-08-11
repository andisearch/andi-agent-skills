# Changelog

All notable changes to this repo are documented here.

## 0.1.0 — 2026-08-11

Initial repo scaffolding.

- `skills/andi-web-search/SKILL.md` — synced from the hosted skill
  (`https://api.andiai.com/.well-known/skills/andi-web-search/SKILL.md`).
- `scripts/sync-skill.mjs` — fetches the hosted skill and overwrites every bundled copy;
  `--check` mode for CI.
- `.claude-plugin/marketplace.json` + `plugins/andi/` — Claude Code plugin marketplace
  and plugin (bundled skill + remote MCP server at `https://api.andiai.com/mcp`).
- `codex/` — Codex plugin (bundled skill + remote MCP server).
- `.github/workflows/sync-check.yml` — CI drift check on PRs, push to `main`, and a daily
  schedule.
- `docs/listings/` — draft (unsubmitted) Claude Code community marketplace and Codex
  listing copy.
