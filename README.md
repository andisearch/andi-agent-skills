# andi-agent-skills

Skills and plugins that let AI agents use the [Andi Search API](https://api.andiai.com) —
real-time web search and page fetch over Andi's own index of tens of billions of pages,
ranked by Trantora for meaning and credibility, returned as ranked, LLM-ready markdown.

The skill content in this repo is a **synced mirror**, not an independent copy. The
single source of truth is the hosted skill at
`https://api.andiai.com/.well-known/skills/andi-web-search/SKILL.md`, served directly by
the Andi Search API. This repo exists so agents and tools that discover skills through
GitHub (marketplaces, plugin installers, the Vercel skills CLI) can find and install it.
See [CLAUDE.md](./CLAUDE.md) for the sync rule.

## Install

| Consumer | Command |
|---|---|
| Vercel skills CLI (40+ agents) | `npx skills add andisearch/andi-agent-skills` |
| Hosted well-known (no repo needed) | `npx skills add https://api.andiai.com/.well-known/skills/andi-web-search/SKILL.md` |
| Claude Code marketplace | `/plugin marketplace add andisearch/andi-agent-skills` then `/plugin install andi@andi-agent-skills` |
| Codex | `$skill-installer install https://github.com/andisearch/andi-agent-skills/tree/main/skills/andi-web-search` |
| CLI (`@andiai/cli`) | `andi init` (coming soon) |

All paths need a free API key — get one at
[console.andiai.com/signup](https://console.andiai.com/signup) and set it as
`ANDI_API_KEY`.

## What's in here

```
skills/andi-web-search/SKILL.md          # synced mirror of the hosted skill
.claude-plugin/marketplace.json          # this repo as a Claude Code plugin marketplace
plugins/andi/                            # Claude Code plugin (skill + remote MCP server)
codex/                                   # Codex plugin (skill + remote MCP server)
scripts/sync-skill.mjs                   # re-fetches the hosted skill; the only writer
docs/listings/                           # draft directory/marketplace listing copy
```

Both plugins bundle the same skill and point at the same remote MCP server
(`https://api.andiai.com/mcp`, `x-api-key` header from your `ANDI_API_KEY` environment
variable) — `andi_web_search` and `andi_fetch_url` tools.

## Claude Code plugin

```
/plugin marketplace add andisearch/andi-agent-skills
/plugin install andi@andi-agent-skills
```

Installs the `andi-web-search` skill and connects the remote MCP server. Set
`ANDI_API_KEY` in your environment before first use.

## Codex plugin

See `codex/.codex-plugin/plugin.json`. Install via your Codex plugin manager, or install
just the skill with the skill-installer command in the table above.

## Updating the skill content

Never hand-edit any `SKILL.md` in this repo. Run:

```bash
npm run sync-skill
```

This re-fetches `https://api.andiai.com/.well-known/skills/andi-web-search/SKILL.md` and
overwrites every bundled copy (`skills/`, `plugins/andi/skills/`, `codex/skills/`). CI
runs `npm run sync-skill:check` on every PR and daily on a schedule, and fails on drift.
To change the skill's actual content, edit the hosted skill in
`the hosted skill` and ship that first.

## License

MIT © [Andi AI](https://andiai.com) — see [LICENSE](./LICENSE) (LazyWeb Inc DBA Andi).

The skill and plugin files in this repo are MIT so agents and marketplaces can copy and
redistribute them freely. The Andi Search API itself is a proprietary hosted service (free
tier available — https://console.andiai.com/signup); API access is governed by its own terms,
not this license. "Andi" and "Andi AI" are trademarks of LazyWeb Inc.
