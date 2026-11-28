# STATUS

## What was built

A beginner manual for connecting AI assistants (Claude Desktop, VS Code, Cursor) to local MCP servers, published by Asdale Dynamics, LLC.

Files:
- idea.md — idea qualification (VERDICT: BUILD)
- README.md — guide overview with Usage section and copy-paste commands
- LICENSE — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- package.json — declares `npm test` (node --test)
- tests/guide.test.js — automated offline checks
- docs/ — 7 markdown docs: overview, Claude Desktop, VS Code, Cursor, testing tools, safety rules, connection worksheet
- site/ — static HTML version of the guide (8 pages + stylesheet)
- STATUS.md — this file

## How to run it

Read the docs in order, starting with docs/00-overview.md, or open site/index.html in a browser.

Prerequisites: Node.js LTS (nodejs.org) for MCP servers.

Install the example filesystem MCP server:

```bash
npm install -g @modelcontextprotocol/server-filesystem
```

Run the automated checks:

```bash
npm test
```

Print docs/connection-worksheet.html or docs/connection-worksheet.md for the fill-in worksheet.

## Verification results

`npm test` (node --test) — 13 tests, 13 pass, 0 fail:
- LICENSE contains exact copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- README credits Asdale Dynamics, LLC
- README has a Usage section with copy-paste code blocks
- All 7 expected docs exist; 3+ real docs present
- Docs contain 3000+ words total
- No stubs, TODOs, or placeholders in docs, README, or LICENSE
- Every markdown link resolves to an existing file
- Site HTML files exist for each doc plus index.html and stylesheet
- Every site HTML link resolves to an existing file
- STATUS.md exists

Checks run offline; no network or secrets required.

## Known gaps

None known at this time.
