const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/mcp/schema', (req, res) => {
  res.json({
    name: 'local-mcp-server',
    version: '0.1.0',
    description: 'A minimal MCP-compatible server for local development',
    endpoints: [
      { path: '/mcp/prompt', method: 'POST', description: 'Submit a prompt and get a generated response' },
      { path: '/health', method: 'GET', description: 'Health check endpoint' },
      { path: '/mcp/schema', method: 'GET', description: 'Server metadata and schema information' }
    ]
  });
});

app.post('/mcp/prompt', (req, res) => {
  const { prompt } = req.body;
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'A valid prompt string is required.' });
  }

  const response = {
    prompt,
    generated: `Generated response for prompt: ${prompt}`,
    suggestions: [
      'Use SAP CPI adapters for secure transport',
      'Consider mapping XML to JSON in a Content Modifier step',
      'Validate endpoints and credentials before deployment'
    ]
  };

  res.json(response);
});

app.listen(port, () => {
  console.log(`Local MCP server listening on http://localhost:${port}`);
});
