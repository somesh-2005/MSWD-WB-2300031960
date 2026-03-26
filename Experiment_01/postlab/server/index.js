// Experiment 01 - PostLab: Multi-route Express Server with Dynamic Responses
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const quotes = [
  "The best way to predict the future is to invent it.",
  "Code is poetry.",
  "First, solve the problem. Then, write the code.",
];

app.get('/api/quote', (req, res) => {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: random });
});

app.get('/api/info', (req, res) => {
  res.json({
    lab: 'Experiment 01 PostLab',
    subject: 'MERN Stack',
    server: 'Express.js',
    port: 5000
  });
});

app.listen(5000, () => console.log('PostLab Server running on port 5000'));
