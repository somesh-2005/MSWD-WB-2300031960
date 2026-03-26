// Experiment 11 - InLab: Accept POST requests
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

const feedback = [];

app.post('/api/feedback', (req, res) => {
  const entry = { id: feedback.length + 1, ...req.body, submittedAt: new Date().toISOString() };
  feedback.push(entry);
  res.status(201).json({ success: true, message: 'Feedback received', id: entry.id });
});

app.get('/api/feedback', (req, res) => res.json(feedback));

app.listen(5000, () => console.log('Feedback API on port 5000'));
