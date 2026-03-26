// Experiment 09 - PostLab: Survey form API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

const surveys = [];

app.post('/api/survey', (req, res) => {
  const survey = { id: surveys.length + 1, ...req.body, submittedAt: new Date().toISOString() };
  surveys.push(survey);
  res.status(201).json({ message: 'Survey submitted', survey });
});

app.get('/api/surveys', (req, res) => res.json({ total: surveys.length, data: surveys }));

app.listen(5000, () => console.log('Survey API on port 5000'));
