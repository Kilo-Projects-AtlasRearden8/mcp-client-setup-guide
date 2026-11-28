# Connecting AI Assistants to Local MCP Servers

A beginner's step-by-step guide from Asdale Dynamics, LLC.

## What is MCP?

MCP stands for Model Context Protocol. Think of it as a plug: one end plugs into an AI assistant (Claude Desktop, VS Code, Cursor), and the other end plugs into a tool or data source on your computer (your files, a database, a website scraper). When the plug is in place, the AI assistant can use that tool to help you.

This guide walks you through installing clients, adding MCP servers, testing that tools work, and following safety rules. It is written for beginners, tested on Windows and macOS, and designed to be printed and worked through one step at a time.

## What you will need

- A Windows or macOS computer
- An internet connection for the initial downloads
- About 45 minutes to work through the whole guide
- No programming experience required

## The three clients we cover

| Client | What it is | Best for |
|--------|------------|----------|
| Claude Desktop | Anthropic's desktop chat app | Chatting with AI about your local files |
| VS Code | Microsoft's free code editor | Using AI inside your coding workspace |
| Cursor | AI-first code editor based on VS Code | AI-assisted coding with local tools |

You do not need all three. Pick the one you already use or want to try.

## How this guide is organized

1. [Overview](00-overview.md) — you are here
2. [Claude Desktop setup](01-claude-desktop.md)
3. [VS Code setup](02-vscode.md)
4. [Cursor setup](03-cursor.md)
5. [Testing your tools](04-testing-tools.md)
6. [Safety rules](05-safety-rules.md)
7. [Connection worksheet](connection-worksheet.md) — printable fill-in sheet

Work through them in order. Each client chapter assumes you have read the overview and safety rules.

## Convention used in this guide

- Commands you type look like this: `npm install -g @modelcontextprotocol/server-filesystem`
- File paths look like this: `C:\Users\YourName\.claude\claude_desktop_config.json` (Windows) or `/Users/YourName/Library/Application Support/Claude/claude_desktop_config.json` (macOS)
- Buttons and menu items look like this: Settings > Extensions

## Credit

Written and published by Asdale Dynamics, LLC (Indiana, formed October 2026). Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.
