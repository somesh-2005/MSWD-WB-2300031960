// Experiment 14 - InLab: Multi-page data API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/home', (req, res) => res.json({ title: 'Welcome Home', message: 'This is the homepage data.' }));
app.get('/api/about', (req, res) => res.json({ title: 'About Us', team: ['Alice', 'Bob', 'Charlie'], founded: 2020 }));
app.get('/api/products', (req, res) => res.json([
  { id: 1, name: 'Widget A', price: 19.99 },
  { id: 2, name: 'Widget B', price: 29.99 },
  { id: 3, name: 'Widget C', price: 9.99 },
]));
app.get('/api/products/:id', (req, res) => {
  const products = [
    { id: 1, name: 'Widget A', price: 19.99, description: 'A great widget for all your needs.' },
    { id: 2, name: 'Widget B', price: 29.99, description: 'Premium quality widget with extra features.' },
    { id: 3, name: 'Widget C', price: 9.99, description: 'Budget-friendly widget option.' },
  ];
  const p = products.find(p => p.id === parseInt(req.params.id));
  p ? res.json(p) : res.status(404).json({ error: 'Not found' });
});

app.listen(5000, () => console.log('Router API on port 5000'));
