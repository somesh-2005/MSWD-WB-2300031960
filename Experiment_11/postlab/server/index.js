// Experiment 11 - PostLab: Order placement API with POST
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

const orders = [];

app.post('/api/orders', (req, res) => {
  const { items, customerName, address } = req.body;
  if (!items || !items.length) return res.status(400).json({ error: 'No items in order' });
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const order = {
    orderId: `ORD-${Date.now()}`, customerName, address, items,
    total, status: 'Placed', placedAt: new Date().toISOString()
  };
  orders.push(order);
  res.status(201).json({ success: true, order });
});

app.get('/api/orders', (req, res) => res.json(orders));

app.listen(5000, () => console.log('Orders API on port 5000'));
