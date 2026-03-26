// Experiment 17 - PostLab: Paginated Products with sorting
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const products = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: parseFloat((Math.random() * 500 + 10).toFixed(2)),
  category: ['Electronics', 'Books', 'Clothing', 'Food'][i % 4],
  inStock: Math.random() > 0.3
}));

app.get('/api/products', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const sort = req.query.sort || 'id';
  const category = req.query.category || '';

  let filtered = category ? products.filter(p => p.category === category) : products;
  filtered = filtered.sort((a, b) => sort === 'price' ? a.price - b.price : a.id - b.id);

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * limit, page * limit);

  res.json({
    data: paged, page, limit,
    totalPages: Math.ceil(total / limit),
    total
  });
});

app.get('/api/categories', (req, res) => res.json([...new Set(products.map(p => p.category))]));

app.listen(5000, () => console.log('Products API on port 5000'));
