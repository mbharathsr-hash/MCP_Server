# Local MCP Server

A minimal local MCP server project for development and testing.

## Overview

This project provides a simple Express-based server that exposes an MCP-style endpoint and a health check.

## Install

```bash
npm install
```

## Run

```bash
npm start
```

For local development with auto-reload, run:

```bash
npm run dev
```

## Endpoints

- `GET /health` - server health check
- `POST /mcp/prompt` - example prompt endpoint
- `GET /mcp/schema` - example MCP schema metadata

## Notes

Use this as a starting point for building a local Model Context Protocol server and extend it with your own AI or application logic.
