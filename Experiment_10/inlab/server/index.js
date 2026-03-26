// Experiment 10 - InLab: Data API for GET requests
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const countries = [
  { code: 'IN', name: 'India', population: 1400000000, continent: 'Asia' },
  { code: 'US', name: 'United States', population: 331000000, continent: 'North America' },
  { code: 'BR', name: 'Brazil', population: 213000000, continent: 'South America' },
  { code: 'CN', name: 'China', population: 1440000000, continent: 'Asia' },
  { code: 'DE', name: 'Germany', population: 83000000, continent: 'Europe' },
];

app.get('/api/countries', (req, res) => res.json(countries));
app.get('/api/countries/:code', (req, res) => {
  const c = countries.find(c => c.code === req.params.code.toUpperCase());
  c ? res.json(c) : res.status(404).json({ error: 'Not found' });
});

app.listen(5000, () => console.log('Countries API on port 5000'));
