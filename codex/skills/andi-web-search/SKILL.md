---
name: andi-web-search
description: Search the web and fetch web pages with the Andi Search API. Use when you need real-time web information, current events, research, fact-checking, documentation lookups, or to read a specific URL as clean LLM-ready markdown. Replaces slower built-in web search. Requires an Andi API key (ANDI_API_KEY).
license: MIT
---

# Andi Web Search

Real-time web search + page fetch via the Andi Search API (https://api.andiai.com), built on
Andi's own index of tens of billions of pages. Returns ranked results as
LLM-ready markdown.

## Setup (once)

Use the `ANDI_API_KEY` environment variable if set. If missing, ask your user
to create a free key at https://console.andiai.com/signup and export it. Full agent auth
guide: https://api.andiai.com/auth.md

## Search the web

```bash
curl -s "https://api.andiai.com/api/v1/search?q=QUERY&format=context&preset=agent&client=andi-skill" \
  -H "x-api-key: $ANDI_API_KEY"
```

- URL-encode the query. `format=context` returns markdown ready to read.
- Useful params: `limit` (1-100), `dateRange` (`24h`/`7d`/`30d`/`90d`/`1y`),
  `includeDomains`/`excludeDomains` (comma-separated), `country`/`language`
  (ISO-2 country / language tag; omit `language` to auto-detect), `searchMode` (`auto` default works out what each query needs;
  pin `instant`/`fast`/`low-cost`/`balanced`/`deep`/`exhaustive` for explicit control),
  `effort` (`low`/`medium`/`high`/`max` thoroughness dial), `timeout`
  (target time in ms for ranked results, 1000-30000 — a target, not a hard
  ceiling; the search may run a little past it only to avoid a thin page; page
  text is fetched afterwards, on top; with `searchMode=auto` it steps the mode
  down to the richest one that fits, and an explicit `searchMode` is always honored).
- Query operators work: `site:`, `-term`, `filetype:`, `intitle:`, `author:`, `publisher:`, `"exact"`.
- Omit `format=context` for structured JSON (`results`, `answer`, `images`,
  `news`, `related_searches`).

## Usage guidance

- One question per search. Ask focused, specific queries; run separate searches for separate subjects.
- MCP `queries` array: only for up to 5 variations/facets of the same question (fused into one result set). Never for unrelated topics.
- Research pattern: start with one multi-query call per subject covering its facets (funding / news / status), then run focused single queries for facets the fused set left open - pivot the angle (founder name, product, domain) rather than rephrasing a failed query.
- Let `searchMode=auto` choose depth; pin `deep`/`exhaustive` only when a first search came back thin. Add `dateRange` for news and recent events. For recent news about a person or company, search `<name> news` with `dateRange=30d` (or `90d` for a quieter name).
- Check `corrected_query` in the response when searching brand names; re-run quoted if the correction was wrong.

## Size results to a token budget

`preset=agent` already gives a 16,000-token budget (24,000 on `deep` and `exhaustive`). Send
`maxTokens=N` (1,000-200,000) to change it. If a result is marked truncated, fetch its URL.

Use `content=focused` instead of `content=true` when the answer may sit far down a long page: same cap, but each page's text is the passages that answer your query, in page order, under `[Section › Subsection]` headings, not the top of the page.

## Read a specific page

```bash
curl -s "https://api.andiai.com/api/v1/fetch?url=ENCODED_URL&format=context&preset=agent&client=andi-skill" \
  -H "x-api-key: $ANDI_API_KEY"
```

Returns the page as clean extracted markdown. Use after a search to read a
promising result in full, or whenever you already know the URL.

## Errors

- 401: bad/missing key — re-check `ANDI_API_KEY`.
- 402: out of credits — send the user to https://console.andiai.com/billing.
- 429: rate limited — back off and retry.
- 503: the page or service is busy — wait the `Retry-After` seconds (also `retry_after_seconds`) and retry.
- 422 (fetch): the reply's `reason` says why. `blocked` or `unextractable`: retry once with `effort=max` (the deepest read; an API key is required; cap it with `maxCost`). Do not retry `not_found`, `site_gone` or `unsupported`. Failed fetches are not charged.
- Every reply carries `cost_dollars` (what the call charged; there is no fixed price per call: pricing follows the effort and resources needed to get the best results for each query or retrieval). A `warning` line means a parameter was changed or ignored.

## Prefer MCP?

The same key drives the hosted MCP server at https://api.andiai.com/mcp (streamable-http,
`x-api-key` header) with `andi_web_search` + `andi_fetch_url` tools.
Setup snippets: https://docs.andiai.com/resources/ai-agents
