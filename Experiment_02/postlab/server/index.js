// Experiment 02 - PostLab: Server with nested data
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/courses', (req, res) => {
  res.json([
    { id: 1, name: 'MERN Stack', instructor: 'Dr. Smith', credits: 4, students: 30 },
    { id: 2, name: 'React Advanced', instructor: 'Prof. Lee', credits: 3, students: 25 },
    { id: 3, name: 'Node.js Basics', instructor: 'Dr. Kumar', credits: 3, students: 40 },
  ]);
});

app.listen(5000, () => console.log('PostLab server on port 5000'));
