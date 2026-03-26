// Experiment 02 - InLab: Express server sending student data
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/students', (req, res) => {
  res.json([
    { id: 1, name: 'Alice', grade: 'A' },
    { id: 2, name: 'Bob', grade: 'B' },
    { id: 3, name: 'Charlie', grade: 'A+' },
  ]);
});

app.listen(5000, () => console.log('Server on port 5000'));
