// Experiment 01 - InLab: Hello World Express Server
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Route: GET /
app.get('/', (req, res) => {
  res.json({ message: 'Hello World from Express Server!' });
});

// Route: GET /api/greet/:name
app.get('/api/greet/:name', (req, res) => {
  const { name } = req.params;
  res.json({ message: `Hello, ${name}! Welcome to MERN Stack.` });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
