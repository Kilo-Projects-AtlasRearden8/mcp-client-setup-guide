# MCP Client Setup Guide

A beginner's manual for connecting AI assistants — Claude Desktop, VS Code, and Cursor — to local MCP servers. Step by step, printable, and tested on Windows and macOS. Published by Asdale Dynamics, LLC.

## What this is

MCP (Model Context Protocol) lets AI assistants use tools and data on your own computer. This guide shows beginners how to install clients, add MCP servers, test that tools work, and follow safety rules. It includes a printable connection worksheet.

No programming experience required.

## Contents

- [docs/00-overview.md](docs/00-overview.md) — What MCP is and what you need
- [docs/01-claude-desktop.md](docs/01-claude-desktop.md) — Claude Desktop setup
- [docs/02-vscode.md](docs/02-vscode.md) — VS Code setup
- [docs/03-cursor.md](docs/03-cursor.md) — Cursor setup
- [docs/04-testing-tools.md](docs/04-testing-tools.md) — Testing your tools
- [docs/05-safety-rules.md](docs/05-safety-rules.md) — Safety rules
- [docs/connection-worksheet.md](docs/connection-worksheet.md) — Printable worksheet
- [site/](site/) — Static HTML version of this guide

## Usage

Read the docs in order, starting with the overview:

```bash
# Open the overview in your default editor (macOS)
open docs/00-overview.md

# Open the overview in your default editor (Windows)
notepad docs/00-overview.md
```

Or browse the static HTML site:

```bash
# Open the HTML home page (macOS)
open site/index.html

# Open the HTML home page (Windows)
start site/index.html
```

Install Node.js (required for MCP servers):

```bash
# Download the LTS installer from nodejs.org, then verify
node --version
npm --version
```

Install the example filesystem MCP server:

```bash
npm install -g @modelcontextprotocol/server-filesystem
```

Run the automated checks for this guide:

```bash
npm test
```

Print the worksheet:

```bash
# Open the worksheet, then print from your browser or editor
open docs/connection-worksheet.md
```

## Credit

Written and published by Asdale Dynamics, LLC (Indiana, formed October 2026). Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).
