# DRAFT — Claude Code community marketplace submission

**Status: DRAFT ONLY. Not submitted anywhere.** For Jed to review and submit himself
(target: `anthropics/claude-plugins-community`, or wherever Anthropic's current community
marketplace submission process points — re-check before submitting, WS9).

---

**Plugin name:** `andi`
**Marketplace name:** `andi-agent-skills`
**Repository:** `https://github.com/andisearch/andi-agent-skills`

**One-liner:**
Real-time web search and page fetch via the Andi Search API — Andi's own index of tens of
billions of pages, ranked by Trantora for meaning and credibility, returned as LLM-ready
markdown.

**Description:**
Andi Search API searches Andi's own index of tens of billions of pages, ranked by Trantora
for meaning and credibility, and returns clean, LLM-ready markdown. This plugin adds the
`andi-web-search` skill and connects Claude Code to Andi's remote MCP server
(`andi_web_search` and `andi_fetch_url` tools) so Claude can search the live web and read
specific pages without you leaving the session. Requires a free API key from
console.andiai.com.

**Category:** Search / Productivity

**Keywords:** web-search, search, mcp, fetch, research, andi

**Install command:**
```
/plugin marketplace add andisearch/andi-agent-skills
/plugin install andi@andi-agent-skills
```

**Requirements:** Free `ANDI_API_KEY` from https://console.andiai.com/signup, set as an
environment variable.

**Links:**
- Homepage: https://andiai.com
- Docs: https://docs.andiai.com
- API: https://api.andiai.com
