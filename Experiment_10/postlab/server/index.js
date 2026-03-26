// Experiment 10 - PostLab: Weather simulation API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const weather = {
  hyderabad: { city: 'Hyderabad', temp: 32, humidity: 65, condition: 'Sunny', wind: 12 },
  mumbai: { city: 'Mumbai', temp: 29, humidity: 82, condition: 'Cloudy', wind: 18 },
  delhi: { city: 'Delhi', temp: 38, humidity: 40, condition: 'Hot', wind: 8 },
  bangalore: { city: 'Bangalore', temp: 24, humidity: 70, condition: 'Partly Cloudy', wind: 10 },
};

app.get('/api/weather/:city', (req, res) => {
  const data = weather[req.params.city.toLowerCase()];
  data ? res.json(data) : res.status(404).json({ error: 'City not found' });
});
app.get('/api/cities', (req, res) => res.json(Object.keys(weather)));

app.listen(5000, () => console.log('Weather API on port 5000'));
