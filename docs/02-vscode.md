# VS Code Setup

Connect Visual Studio Code to a local MCP server, step by step.

## What this chapter covers

1. Install VS Code
2. Install the official MCP extension for VS Code
3. Add an MCP server to your VS Code settings
4. Reload VS Code and test a tool

This chapter uses the official filesystem MCP server as the working example, same as the [Claude Desktop chapter](01-claude-desktop.md).

## Step 1: Install VS Code

1. Go to code.visualstudio.com in your web browser.
2. Download VS Code for Windows or macOS.
3. Open the installer and follow the prompts.
4. Open VS Code when the install finishes.

If you already have VS Code, update it to the latest version: Help > Check for Updates.

## Step 2: Install the MCP extension

VS Code connects to MCP servers through an extension. The official one is published by Anthropic (modelcontextprotocol).

1. Open VS Code.
2. Click the Extensions icon in the left sidebar (it looks like four squares, or press `Ctrl+Shift+X` on Windows / `Cmd+Shift+X` on macOS).
3. In the search box, type `mcp`.
4. Find the extension named **Model Context Protocol** (publisher: modelcontextprotocol or Anthropic).
5. Click Install.
6. Wait for the install to finish, then click Reload if prompted.

If you cannot find the extension, make sure you are signed into the Extensions marketplace and that your internet connection is working.

## Step 3: Choose a folder to share

Decide which folder VS Code's MCP server should be allowed to read. Create a folder:

- Windows: `C:\Users\YourName\vscode-mcp-files`
- macOS: `/Users/YourName/vscode-mcp-files`

Put a few text files in it for testing.

Open that folder in VS Code: File > Open Folder, then select the folder.

## Step 4: Add the server to your VS Code settings

MCP servers in VS Code are configured in your user or workspace settings as JSON.

1. Open VS Code settings: File > Preferences > Settings (Windows) or Code > Settings > Settings (macOS), or press `Ctrl+,` / `Cmd+,`.
2. In the search box at the top, type `mcp servers`.
3. Click **Edit in settings.json** next to "Mcp: Servers".

If you prefer, you can open the file directly:
- Windows: `%APPDATA%\Code\User\settings.json`
- macOS: `~/Library/Application Support/Code/User/settings.json`

Add an entry for the filesystem server. Your `settings.json` should contain something like:

```json
"mcp": {
  "servers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/YourName/vscode-mcp-files"
      ]
    }
  }
}
```

### Important edits

- Replace `/Users/YourName/vscode-mcp-files` with the full path to the folder you opened in Step 3.
- On Windows, use forward slashes: `"C:/Users/YourName/vscode-mcp-files"`.
- Make sure the JSON is valid — no trailing commas, no comments.

Save the file.

## Step 5: Reload VS Code

1. Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (macOS) to open the Command Palette.
2. Type `Developer: Reload Window` and press Enter.
3. VS Code will close and reopen.

## Step 6: Test that the tool works

1. Open the Chat panel in VS Code (the Copilot or MCP chat icon in the left sidebar, depending on your extensions).
2. Start a new chat and send a message like:

```
List the files in my vscode-mcp-files folder.
```

3. If the connection works, VS Code will ask for permission to use the filesystem tool. Click Allow.
4. You should see a list of the files in your folder.

If you do not see an MCP chat option, make sure the MCP extension is installed and enabled, and that you reloaded the window in Step 5.

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|--------------|-----|
| Extension not found | Wrong search term or marketplace issue | Search for "Model Context Protocol" and verify the publisher |
| Tool does not appear | Settings not saved or window not reloaded | Save settings.json and run Developer: Reload Window |
| Permission denied | Folder path is wrong | Point the config at a folder inside your user directory |
| `npx` not found | Node.js not installed | Install Node.js LTS from nodejs.org |

## What to put in your worksheet

After you finish this chapter, fill in the VS Code section of the [connection worksheet](connection-worksheet.md):
- Settings file path
- Server command
- Folder you shared
- Test result (pass/fail)

## Credit

Written and published by Asdale Dynamics, LLC.
