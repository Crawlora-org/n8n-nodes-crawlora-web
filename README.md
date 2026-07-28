# n8n-nodes-crawlora-web

An [n8n](https://n8n.io) community node for the **Crawlora Web Scraper**. Turn any URL
into clean, LLM-ready **Markdown**, **HTML**, **links**, or **metadata** in one step —
with managed proxies, headless-browser rendering, and anti-bot handling behind a single
API call. Works as a regular node and as an **AI Agent tool**.

[Crawlora](https://crawlora.net?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-crawlora-web) is an agent-native web scraping and structured-data API.
This package is the focused, single-service **web scraping** node; for the full catalog of
300+ structured endpoints (search, marketplaces, social, maps, app stores, finance, and
more) see the [Crawlora MCP server](https://crawlora.net/mcp?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-crawlora-web).

## Installation

Follow the [community node installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

In your n8n instance, go to **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-crawlora-web
```

Or install from the command line in your n8n root folder:

```bash
npm install n8n-nodes-crawlora-web
```

## Credentials

You need a Crawlora API key. Create one in the [Crawlora dashboard](https://crawlora.net/app/api-keys?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-crawlora-web).

In n8n, add a **Crawlora API** credential and paste your key. The key is sent as the
`x-api-key` header on every request.

## Operations

### Web Scraping → Scrape

Scrape a single URL into the formats you choose.

| Field | Description |
|---|---|
| **URL** | The page to scrape, e.g. `https://example.com`. |
| **Formats** | One or more of `markdown` (default), `html`, `raw_html`, `links`, `metadata`. |
| **Only Main Content** | Strip navigation, headers, footers, and other boilerplate (default `true`). |
| **Render Mode** | `auto` (default — escalate from HTTP to a headless browser only when needed), `http`, `browser`, or `unblocker`. |
| **Wait For (ms)** | Extra time to wait after load when rendering in a browser. |
| **Max Age (ms)** | Return a cached page if it is newer than this many milliseconds — saves credits and time. `0` always fetches fresh. |
| **Store in Cache** | Cache this scrape for later Max Age reuse (default `true`). |

**Example output** (`formats: ["markdown", "links", "metadata"]`):

```json
{
  "markdown": "# Example Domain\n\nThis domain is for use in illustrative examples…",
  "links": ["https://www.iana.org/domains/example"],
  "metadata": {
    "title": "Example Domain",
    "language": "en",
    "status_code": 200,
    "source_url": "https://example.com",
    "content_type": "text/html; charset=UTF-8"
  },
  "scrape": { "method": "http", "escalated": false }
}
```

## Use as an AI Agent tool

This node has `usableAsTool` enabled, so an n8n **AI Agent** can call it directly — for
example, "read this URL and summarize it" or "extract the links from this page" — without a
custom HTTP node.

## Compatibility

- Requires n8n with `n8nNodesApiVersion: 1` (n8n `1.x`).
- Node.js `>=20.15`.

## Resources

- [Crawlora documentation](https://crawlora.net/docs?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-crawlora-web)
- [Crawlora pricing](https://crawlora.net/pricing?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-crawlora-web) — credit-based, billed on success
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)

## License

[MIT](LICENSE)
