FROM node:22-alpine

WORKDIR /app

COPY package.json mcp-bridge.mjs server.json glama.json ./

ENV NODE_ENV=production
ENV MCP_REMOTE_URL=https://96claw.com/mcp

ENTRYPOINT ["node", "/app/mcp-bridge.mjs"]
