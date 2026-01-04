# LibreChat MCP Server Marketplace

This is a simplified version of LibreChat focused on providing an MCP (Model Context Protocol) Server Marketplace where users can discover, connect to, and interact with remote MCP servers.

## What's Changed

### Frontend Changes
- **Agents Hub → MCP Server Marketplace**: The agents marketplace has been transformed into an MCP server discovery and connection interface
- **Simplified Chat Interface**: Removed features like:
  - Speech-to-text and text-to-speech
  - Web search integration
  - Prompt/preset system
  - Mention system
  - Badge system
- **Minimal Right Sidebar**: Only essential MCP server connection management is shown

### Backend Changes
- **Removed Endpoints**: The following API endpoints have been disabled:
  - `/api/actions` - Actions system
  - `/api/search` - Web search
  - `/api/presets` - Presets
  - `/api/prompts` - Prompt library
  - `/api/categories` - Agent categories (now handled in MCP)
  - `/api/balance` - Balance/credits system
  - `/api/assistants` - OpenAI assistants
  - `/api/agents` - Agent system (replaced by MCP servers)
  - `/api/memories` - Memories system

- **Core Endpoints Kept**:
  - `/api/auth` - Authentication
  - `/api/mcp` - MCP server management (core functionality)
  - `/api/config` - Configuration
  - `/api/convos` - Conversations
  - `/api/messages` - Messages
  - `/api/files` - File handling
  - `/api/models` - Model management
  - `/api/keys` - API keys

## Docker Deployment

### Quick Start

1. **Clone the repository** (if not already done)
   ```bash
   git clone https://github.com/your-repo/LibreChat.git
   cd LibreChat
   git checkout feature/mcp-marketplace-transformation
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

3. **Start with Docker Desktop**
   ```bash
   # Using the simplified MCP marketplace compose file
   docker-compose -f docker-compose.mcp.yml up -d
   ```

4. **Access the marketplace**
   - Open your browser to `http://localhost:3080`
   - Register/login
   - Navigate to the MCP Server Marketplace

### Docker Desktop Instructions

1. Open Docker Desktop
2. Navigate to the "Containers" tab
3. Click "Create" or use the CLI command above
4. Monitor logs in Docker Desktop to ensure all services start successfully

### Services

The simplified deployment includes:
- **api**: LibreChat MCP Marketplace application
- **mongodb**: Database for user data and conversations
- **meilisearch**: Search index for conversations

Removed services (compared to full LibreChat):
- **rag_api**: RAG functionality removed
- **vectordb**: Vector database not needed for basic MCP marketplace

## Features

### MCP Server Marketplace
- Browse available MCP servers
- Search for servers by name or description
- View server details including available tools
- Connect/disconnect to MCP servers
- OAuth support for servers requiring authentication

### Chat Interface
- Simple message input
- File attachment support
- Connected MCP servers shown as badges
- Clean, focused UI for MCP interaction

### Connection Management
- View connected MCP servers
- Manage OAuth flows
- Configure server settings
- Monitor connection status

## Environment Variables

Key environment variables for MCP marketplace:

```env
# Core settings
PORT=3080
HOST=localhost
MONGO_URI=mongodb://127.0.0.1:27017/LibreChat

# MCP Configuration
MCP_OAUTH_ON_AUTH_ERROR=true
MCP_OAUTH_DETECTION_TIMEOUT=5000
MCP_CONNECTION_CHECK_TTL=60000

# Optional: If you want to use specific AI providers
OPENAI_API_KEY=user_provided
ANTHROPIC_API_KEY=user_provided
GOOGLE_KEY=user_provided
```

## Building from Source

If you want to build your own Docker image:

```bash
# Build the image
docker build -t librechat-mcp-marketplace .

# Update docker-compose.mcp.yml to use your image
# Change: image: ghcr.io/danny-avila/librechat-dev:latest
# To: image: librechat-mcp-marketplace:latest

# Start services
docker-compose -f docker-compose.mcp.yml up -d
```

## Troubleshooting

### Container won't start
- Check Docker Desktop logs
- Verify `.env` file exists and is properly configured
- Ensure ports 3080, 27017, and 7700 are not in use

### Can't connect to MCP servers
- Check network connectivity
- Verify MCP server URL is correct
- Review OAuth configuration if required
- Check API logs for connection errors

### Database issues
- Ensure MongoDB container is running
- Check data-node volume permissions
- Review MongoDB logs in Docker Desktop

## Development

To run in development mode:

```bash
# Start backend
npm run backend:dev

# In another terminal, start frontend
npm run frontend:dev
```

## Updating

To update to the latest version:

```bash
git pull origin feature/mcp-marketplace-transformation
docker-compose -f docker-compose.mcp.yml down
docker-compose -f docker-compose.mcp.yml pull
docker-compose -f docker-compose.mcp.yml up -d
```

## Support

For issues or questions:
- Check the main LibreChat documentation: https://librechat.ai
- Review MCP protocol documentation
- Open an issue on GitHub

## License

Same license as LibreChat (see main LICENSE file)
