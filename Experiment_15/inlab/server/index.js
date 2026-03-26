// Experiment 15 - InLab: Theme/Config API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/config', (req, res) => {
  res.json({
    appName: 'MERN Lab App',
    version: '1.0.0',
    themes: ['light', 'dark', 'solarized'],
    defaultTheme: 'light',
    primaryColor: '#3498db'
  });
});

app.listen(5000, () => console.log('Config API on port 5000'));
