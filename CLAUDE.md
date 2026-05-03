# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Run server (dev, no build)
npm run server:dev

# Run client (dev, no build)
npm run client:dev

# Build TypeScript → build/
npm run server:build

# Watch mode build
npm run server:build:watch

# Inspect MCP server with visual debugger (disables auth)
npm run server:inspect
```

> TypeScript config lives at `ts.config.json` (not `tsconfig.json`). Build output goes to `build/`.

## Architecture

MCP server + AI client project using the [Model Context Protocol SDK](https://github.com/modelcontextprotocol/sdk).

- **`src/server.ts`** — MCP server. Exposes tools, resources, and prompts via `McpServer` from `@modelcontextprotocol/sdk`.
- **`src/client.ts`** — MCP client (not yet created). Will connect to the server and invoke tools using the Vercel AI SDK (`ai` package) with Google Gemini (`@ai-sdk/google`).

**Transport:** stdio (default for local MCP). Inspector script uses HTTP by spawning server as subprocess.

**Key deps:**
- `@modelcontextprotocol/sdk` — MCP server/client primitives
- `ai` + `@ai-sdk/google` — Vercel AI SDK with Gemini as LLM backend
- `@inquirer/prompts` — interactive CLI prompts for client
- `zod` — tool input schema validation
- `dotenv` — env vars (API keys)
