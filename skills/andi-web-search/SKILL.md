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
curl -s "https://api.andiai.com/api/v1/search?q=QUERY&format=context&client=andi-skill" \
  -H "x-api-key: $ANDI_API_KEY"
```

- URL-encode the query. `format=context` returns markdown ready to read.
- Useful params: `limit` (1-100), `dateRange` (`24h`/`7d`/`30d`/`1y`),
  `includeDomains`/`excludeDomains` (comma-separated), `country`/`language`
  (ISO codes), `searchMode` (`auto` default works out what each query needs;
  pin `fast`/`low-cost`/`balanced`/`deep`/`exhaustive` for explicit control),
  `effort` (`low`/`medium`/`high`/`max` thoroughness dial), `timeout`
  (target time in ms for ranked results, 1000-30000 — a target, not a hard
  ceiling; the search may run a little past it only to avoid a thin page; page
  text is fetched afterwards, on top; with `searchMode=auto` it steps the mode
  down to the richest one that fits, and an explicit `searchMode` is always honored).
- Query operators work: `site:`, `-term`, `filetype:`, `intitle:`, `"exact"`.
- Omit `format=context` for structured JSON (`results`, `answer`, `images`,
  `news`, `related_searches`).

## Usage guidance

- One question per search. Ask focused, specific queries; run separate searches for separate subjects.
- MCP `queries` array: only for up to 5 variations/facets of the same question (fused into one result set). Never for unrelated topics.
- Research pattern: start with one multi-query call per subject covering its facets (funding / news / status), then run focused single queries for facets the fused set left open - pivot the angle (founder name, product, domain) rather than rephrasing a failed query.
- Let `searchMode=auto` choose depth; pin `deep`/`exhaustive` only when a first search came back thin. Add `dateRange` for news and recent events.
- Check `corrected_query` in the response when searching brand names; re-run quoted if the correction was wrong.

## Size results to a token budget

`maxContentLength` caps each result's page text in characters (only with `content=true`), so
`limit` × `maxContentLength` bounds the page text, at roughly 4 characters per token. Example for
about 16,000 tokens:

```bash
curl -s "https://api.andiai.com/api/v1/search?q=QUERY&format=context&content=true&limit=8&maxContentLength=8000&client=andi-skill" \
  -H "x-api-key: $ANDI_API_KEY"
```

8 results × 8,000 characters = 64,000 characters at most. Without `maxContentLength` the cap follows
the mode: 25,000 characters per result in `fast` and `low-cost`, 100,000 in `balanced`, 250,000 in
`deep` and `exhaustive`. Titles, descriptions and extracts are not capped by it. With `queries`,
`limit` applies per query.

Use `content=focused` instead of `content=true` when the answer may sit far down a long page: same price and cap, but each page's text is the passages that answer your query, in page order, under `[Section › Subsection]` headings, not the top of the page.

## Read a specific page

```bash
curl -s "https://api.andiai.com/api/v1/fetch?url=ENCODED_URL&format=context&client=andi-skill" \
  -H "x-api-key: $ANDI_API_KEY"
```

Returns the page as clean extracted markdown. Use after a search to read a
promising result in full, or whenever you already know the URL.

## Errors

- 401: bad/missing key — re-check `ANDI_API_KEY`.
- 402: out of credits — send the user to https://console.andiai.com/billing.
- 429: rate limited — back off and retry.
- 422 (fetch): page could not be extracted — do not retry.

## Prefer MCP?

The same key drives the hosted MCP server at https://api.andiai.com/mcp (streamable-http,
`x-api-key` header) with `andi_web_search` + `andi_fetch_url` tools.
Setup snippets: https://docs.andiai.com/resources/ai-agents
