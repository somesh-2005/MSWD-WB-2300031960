// Experiment 04 - InLab: Timer and clock API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/time', (req, res) => {
  const now = new Date();
  res.json({
    time: now.toLocaleTimeString(),
    date: now.toLocaleDateString(),
    timestamp: now.getTime()
  });
});

app.listen(5000, () => console.log('Server on port 5000'));
