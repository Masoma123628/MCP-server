const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('✅ Playwright MCP Server is running!');
});

app.post('/run-test', (req, res) => {
  const { testName } = req.body;
  console.log(`🧪 Requested to run test: ${testName}`);
  res.json({ status: 'received', testName });
});

app.listen(port, () => {
  console.log(`🚀 MCP Server running at http://localhost:${port}`);
});
