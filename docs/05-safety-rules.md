# Safety Rules for MCP Connections

MCP gives an AI assistant access to your computer. Use these rules to stay safe.

## Rule 1: Only share folders you are comfortable with an AI reading

An MCP filesystem server can read every file inside the folder you point it at. Do not point it at:
- Your entire user folder or hard drive
- Folders with passwords, tax returns, IDs, or medical records
- Folders containing other people's private information

Create a dedicated folder for MCP experiments and put only practice files in it.

## Rule 2: Read the permission prompt before clicking Allow

The first time a tool runs, your client should ask for permission. Read what it asks. If it requests access to something you did not expect, click Deny and check your config.

## Rule 3: Do not paste secrets into config files

MCP config files are plain text. Never put API keys, passwords, or personal identification numbers in them. If a guide tells you to paste a secret into a config file, do not follow it.

## Rule 4: Only install servers from sources you trust

The official MCP servers from modelcontextprotocol.org are a good starting point. Before installing a random server from a forum or social media, check who published it and what it can access. Remember: an MCP server runs code on your computer.

## Rule 5: Keep your client and servers updated

Outdated software can have security bugs. Update Node.js, Claude Desktop, VS Code, Cursor, and MCP server packages regularly.

## Rule 6: This is education, not medical or professional advice

If you are a healthcare worker using this guide, remember that AI assistants are not a substitute for clinical judgment. Do not enter real patient data into MCP-connected assistants. This guide is for learning how the tools work.

## Rule 7: Turn off servers when you are done experimenting

When you finish a practice session, remove the server from your config or quit the client. Fewer active connections means less risk.

## Quick checklist

- [ ] I am sharing a dedicated practice folder, not my whole computer
- [ ] No passwords or secrets are in any config file
- [ ] I read permission prompts before clicking Allow
- [ ] I installed servers from trusted sources
- [ ] I know how to remove a server from my config

## Credit

Written and published by Asdale Dynamics, LLC.
