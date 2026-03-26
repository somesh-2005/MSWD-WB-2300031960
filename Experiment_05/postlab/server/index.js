// Experiment 05 - PostLab: Products REST API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 999, category: 'Electronics', stock: 10 },
  { id: 2, name: 'Book', price: 29, category: 'Education', stock: 50 },
];
let nextId = 3;

app.get('/api/products', (req, res) => res.json(products));
app.post('/api/products', (req, res) => { const p = { id: nextId++, ...req.body }; products.push(p); res.status(201).json(p); });
app.put('/api/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  products[idx] = { ...products[idx], ...req.body };
  res.json(products[idx]);
});
app.delete('/api/products/:id', (req, res) => {
  products = products.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: 'Product deleted' });
});

app.listen(5000, () => console.log('Products API on port 5000'));
