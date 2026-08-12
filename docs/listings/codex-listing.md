# DRAFT — Codex plugin listing

**Status: DRAFT ONLY. Not submitted anywhere.** For Jed to review and submit himself
(target: Codex plugin marketplace / directory — re-check the current submission process
before submitting, WS9).

---

**Plugin name:** `andi`
**Repository:** `https://github.com/andisearch/andi-agent-skills` (path: `codex/`)

**Short description (subtitle):**
Real-time web search + page fetch over Andi's own index

**Long description:**
Andi Search API returns ranked, LLM-ready markdown from Andi's own index of tens of
billions of pages, ranked by Trantora for meaning and credibility. This plugin bundles
the `andi-web-search` skill and a remote MCP server (`andi_web_search`, `andi_fetch_url`
tools) so Codex can search the live web and read specific pages directly. Requires a free
`ANDI_API_KEY` from console.andiai.com/signup.

**Developer name:** Andi

**Category:** Productivity

**Capabilities:** Interactive

**Website:** https://andiai.com

**Skill-only install (no plugin manager):**
```
$skill-installer install https://github.com/andisearch/andi-agent-skills/tree/main/skills/andi-web-search
```
