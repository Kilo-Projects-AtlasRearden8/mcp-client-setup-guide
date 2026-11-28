# Cursor Setup

Connect Cursor to a local MCP server, step by step.

## What this chapter covers

1. Install Cursor
2. Open Cursor's MCP settings
3. Add an MCP server to the settings
4. Restart Cursor and test a tool

Cursor is an AI-first code editor based on VS Code. It has built-in MCP support, so you do not need to install a separate extension.

This chapter uses the official filesystem MCP server as the working example, same as the [Claude Desktop](01-claude-desktop.md) and [VS Code](02-vscode.md) chapters.

## Step 1: Install Cursor

1. Go to cursor.com in your web browser.
2. Download Cursor for Windows or macOS.
3. Open the installer and follow the prompts.
4. Sign in or create an account when Cursor opens.

If you already have Cursor, update it to the latest version.

## Step 2: Open Cursor's MCP settings

1. Open Cursor.
2. Open Settings: the gear icon in the sidebar, or press `Ctrl+,` (Windows) / `Cmd+,` (macOS).
3. In the settings search box, type `mcp`.
4. Look for the MCP section (sometimes under Features > MCP).

## Step 3: Choose a folder to share

Decide which folder Cursor's MCP server should be allowed to read. Create a folder:

- Windows: `C:\Users\YourName\cursor-mcp-files`
- macOS: `/Users/YourName/cursor-mcp-files`

Put a few text files in it for testing.

Open that folder in Cursor: File > Open Folder, then select the folder.

## Step 4: Add the server to Cursor's MCP settings

Cursor stores MCP server configs in a JSON settings file. In the MCP settings section, click **Edit JSON** or **Add server**.

Add an entry like this:

```json
"mcp": {
  "servers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/YourName/cursor-mcp-files"
      ]
    }
  }
}
```

### Important edits

- Replace `/Users/YourName/cursor-mcp-files` with the full path to the folder you opened in Step 3.
- On Windows, use forward slashes: `"C:/Users/YourName/cursor-mcp-files"`.
- Make sure the JSON is valid — no trailing commas, no comments.

Save the settings.

## Step 5: Restart Cursor

1. Fully quit Cursor (Quit on macOS; on Windows, make sure it is not running in the tray).
2. Open Cursor again.

## Step 6: Test that the tool works

1. Open the Chat panel in Cursor (the chat icon in the sidebar).
2. Start a new chat and send a message like:

```
List the files in my cursor-mcp-files folder.
```

3. If the connection works, Cursor will ask for permission to use the filesystem tool. Click Allow.
4. You should see a list of the files in your folder.

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|--------------|-----|
| No MCP section in settings | Outdated Cursor version | Update Cursor from cursor.com |
| Tool does not appear | Settings not saved or Cursor not restarted | Save settings and fully quit and reopen Cursor |
| Permission denied | Folder path is wrong | Point the config at a folder inside your user directory |
| `npx` not found | Node.js not installed | Install Node.js LTS from nodejs.org |

## What to put in your worksheet

After you finish this chapter, fill in the Cursor section of the [connection worksheet](connection-worksheet.md):
- Settings file path
- Server command
- Folder you shared
- Test result (pass/fail)

## Credit

Written and published by Asdale Dynamics, LLC.
