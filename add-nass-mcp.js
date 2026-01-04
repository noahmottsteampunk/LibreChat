const mongoose = require('mongoose');
const crypto = require('crypto');
const { Agent } = require('./api/db/models');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/LibreChat';

async function addNASSMCPServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    const User = mongoose.model('User');
    const AclEntry = mongoose.model('AclEntry');

    let systemUser = await User.findOne({ email: 'system@librechat.ai' });

    if (!systemUser) {
      systemUser = await User.create({
        email: 'system@librechat.ai',
        username: 'System',
        name: 'System',
      });
      console.log('Created system user');
    }

    const agentId = `agent_${crypto.randomBytes(12).toString('hex')}`;

    const nassAgent = {
      id: agentId,
      name: 'NASS QuickStats MCP',
      description: 'Access USDA NASS QuickStats agricultural data including crops, livestock, economics, and demographics through MCP server',
      author: systemUser._id,
      authorName: 'System',
      avatar: {
        filepath: null,
        source: null,
      },
      category: 'general',
      provider: 'mcp',
      mcpServerNames: ['nass-quickstats'],
      projectIds: [],
      tools: [],
      model: 'gpt-4',
      endpoint: 'azureOpenAI',
    };

    const existing = await Agent.findOne({ name: 'NASS QuickStats MCP' });

    let createdAgent;
    if (existing) {
      console.log('NASS QuickStats MCP already exists, updating...');
      await Agent.findByIdAndUpdate(existing._id, nassAgent);
      createdAgent = await Agent.findById(existing._id);
      console.log('Updated existing NASS QuickStats MCP');
    } else {
      const timestamp = new Date();
      const versionId = `agent_${crypto.randomBytes(12).toString('hex')}`;
      const agentData = {
        ...nassAgent,
        versions: [
          {
            ...nassAgent,
            id: versionId,
            createdAt: timestamp,
            updatedAt: timestamp,
          },
        ],
      };

      createdAgent = await Agent.create(agentData);
      console.log('Created NASS QuickStats MCP server in marketplace');
    }

    // Grant public permission to the agent
    const publicPermission = await AclEntry.findOne({
      resourceId: createdAgent._id,
      principalType: 'public',
    });

    if (!publicPermission) {
      await AclEntry.create({
        resourceId: createdAgent._id,
        resourceType: 'agent',
        principalType: 'public',
        principalId: null,
        permissionBits: 1, // VIEW permission
      });
      console.log('Granted public VIEW permission to agent');
    }

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error adding NASS MCP server:', error);
    process.exit(1);
  }
}

addNASSMCPServer();
