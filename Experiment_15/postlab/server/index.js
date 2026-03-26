// Experiment 15 - PostLab: Cart API for Context
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'React Book', price: 49, emoji: '📘' },
    { id: 2, name: 'Node.js Guide', price: 39, emoji: '📗' },
    { id: 3, name: 'MongoDB Atlas', price: 59, emoji: '📙' },
    { id: 4, name: 'Express Handbook', price: 29, emoji: '📕' },
  ]);
});

app.listen(5000, () => console.log('Products API on port 5000'));
