# Claude Desktop Setup

Connect Claude Desktop to a local MCP server, step by step.

## What this chapter covers

1. Install Claude Desktop
2. Install an MCP server (we use the official filesystem server as the example)
3. Find or create the Claude Desktop config file
4. Add the server to the config
5. Restart Claude Desktop and test a tool

This chapter uses the [official filesystem MCP server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem) as the working example because it is safe, local, and easy to verify.

## Step 1: Install Claude Desktop

1. Go to claude.ai/download in your web browser.
2. Download Claude Desktop for Windows or macOS.
3. Open the installer and follow the prompts.
4. Sign in with your Anthropic account when it opens.

If you already have Claude Desktop installed, open it and check for updates before continuing.

## Step 2: Install the filesystem MCP server

MCP servers are usually Node.js packages. You install them with npm, which comes with Node.js.

### Install Node.js (if you do not have it)

1. Go to nodejs.org and download the LTS installer for Windows or macOS.
2. Run the installer and accept the defaults.
3. Open a new terminal (Command Prompt or PowerShell on Windows; Terminal on macOS) and type:

```bash
node --version
```

You should see a version number like `v22.x.x`. If you see an error, restart your terminal and try again.

### Install the filesystem server

In your terminal, run:

```bash
npm install -g @modelcontextprotocol/server-filesystem
```

The `-g` flag installs it globally so Claude Desktop can find it. Wait for the install to finish. You should see a message like `added 1 package`.

### Find where the server was installed

On Windows, global npm packages usually live in:

```
C:\Users\YourName\AppData\Roaming\npm
```

On macOS, they usually live in:

```
/usr/local/lib/node_modules
```

You do not need to browse to this folder yet; we only need the package name, `@modelcontextprotocol/server-filesystem`, for the config file.

## Step 3: Choose a folder to share

Decide which folder on your computer Claude Desktop should be allowed to read. For this example, create a folder:

- Windows: `C:\Users\YourName\claude-mcp-files`
- macOS: `/Users/YourName/claude-mcp-files`

Put a few text files in it so you have something to test with later.

## Step 4: Find or create the config file

Claude Desktop reads MCP server settings from a JSON config file.

- Windows: `%APPDATA%\Claude\claude_desktop_config.json`
  - Full path example: `C:\Users\YourName\AppData\Roaming\Claude\claude_desktop_config.json`
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
  - Full path example: `/Users/YourName/Library/Application Support/Claude/claude_desktop_config.json`

### On Windows

1. Press `Windows key + R`, type `%APPDATA%\Claude`, and press Enter.
2. If the folder does not exist, create it.
3. If `claude_desktop_config.json` does not exist, create a new text file named `claude_desktop_config.json`.

### On macOS

1. Open Terminal.
2. Run:

```bash
mkdir -p "$HOME/Library/Application Support/Claude"
```

3. If `claude_desktop_config.json` does not exist, create it in that folder.

## Step 5: Add the filesystem server to the config

Open `claude_desktop_config.json` in a text editor (Notepad on Windows, TextEdit on macOS — make sure TextEdit is in plain-text mode).

Replace the entire contents with:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/YourName/claude-mcp-files"
      ]
    }
  }
}
```

### Important edits

- Replace `/Users/YourName/claude-mcp-files` with the full path to the folder you created in Step 3.
- On Windows, use forward slashes or double backslashes in JSON paths, for example:
  `"C:/Users/YourName/claude-mcp-files"` or `"C:\\Users\\YourName\\claude-mcp-files"`.
- Do not add comments inside the JSON file. JSON does not allow comments, and Claude Desktop will ignore the file if it contains them.

Save the file.

## Step 6: Restart Claude Desktop

1. Ful quit Claude Desktop (Quit on macOS, or close the window and make sure it is not running in the tray on Windows).
2. Open Claude Desktop again.

## Step 7: Test that the tool works

1. Start a new chat in Claude Desktop.
2. Look for a small hammer or tool icon in the message input area, or send a message like:

```
List the files in my claude-mcp-files folder.
```

3. If the connection works, Claude Desktop will ask for permission to use the filesystem tool. Click Allow.
4. You should see a list of the files in your folder.

If nothing happens, see the troubleshooting section below.

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|--------------|-----|
| Claude Desktop does not show the tool | Config file is in the wrong folder | Verify the path in Step 4 matches your operating system |
| Error starting server | Typo in the config JSON | Open the file and check for missing commas, quotes, or brackets |
| Permission denied on a folder | The folder path is wrong or inaccessible | Point the config at a folder you own, such as inside your user folder |
| `npx` not found | Node.js is not installed or not on your PATH | Reinstall Node.js LTS and open a new terminal |

## What to put in your worksheet

After you finish this chapter, fill in the Claude Desktop section of the [connection worksheet](connection-worksheet.md):
- Config file path
- Server command
- Folder you shared
- Test result (pass/fail)

## Credit

Written and published by Asdale Dynamics, LLC.
