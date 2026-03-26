// Experiment 09 - InLab: Form submission API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

const registrations = [];

app.post('/api/register', (req, res) => {
  const { name, email, age } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
  const record = { id: registrations.length + 1, name, email, age, registeredAt: new Date().toISOString() };
  registrations.push(record);
  res.status(201).json({ message: 'Registered successfully', data: record });
});

app.get('/api/registrations', (req, res) => res.json(registrations));

app.listen(5000, () => console.log('Form API on port 5000'));
