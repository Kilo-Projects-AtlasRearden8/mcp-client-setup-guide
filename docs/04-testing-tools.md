# Testing Your MCP Tools

Verify that each connection actually works before you rely on it.

## Why testing matters

An MCP server can be installed and listed in your config without actually working. Path typos, permission issues, and missing Node.js installations are common. A two-minute test prevents confusion later.

## The standard test

For every client you set up ([Claude Desktop](01-claude-desktop.md), [VS Code](02-vscode.md), or [Cursor](03-cursor.md)):

1. Start a new chat.
2. Send a message that uses a local tool, for example:

```
List the files in my mcp-files folder.
```

3. Watch for a permission prompt. The first time, the assistant should ask whether it may use the filesystem tool. Click Allow.
4. Confirm the assistant returns a real list of files from your folder, not an error or a made-up answer.

## What a pass looks like

A passing test shows:
- A permission dialog appears (first run only)
- The assistant names actual files in your chosen folder
- No error messages about "server not found" or "command not found"

## What a fail looks like

- The assistant says it cannot find the tool
- An error mentions `ENOENT`, `command not found`, or a path problem
- The assistant invents a file list instead of reading your folder

If the test fails, revisit the troubleshooting table in that client's chapter.

## Testing more than one server

If you add multiple MCP servers, repeat the standard test for each one, using a task that matches the server (for example, a database server should be tested with a query, not a file list).

## Testing after changes

Re-run the standard test whenever you:
- Edit the config or settings file
- Move or rename the shared folder
- Update Node.js, the client, or the MCP server package
- Restore your computer from a backup

## Record your results

Fill in the test results in the [connection worksheet](connection-worksheet.md) for each client and each server. A dated pass/fail record makes it easy to notice when something breaks.

## Credit

Written and published by Asdale Dynamics, LLC.
