// Experiment 03 - InLab: Simple counter API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let serverCount = 0;

app.post('/api/count', (req, res) => {
  const { action } = req.body;
  if (action === 'increment') serverCount++;
  if (action === 'decrement') serverCount--;
  if (action === 'reset') serverCount = 0;
  res.json({ count: serverCount });
});

app.get('/api/count', (req, res) => res.json({ count: serverCount }));

app.listen(5000, () => console.log('Server on port 5000'));
