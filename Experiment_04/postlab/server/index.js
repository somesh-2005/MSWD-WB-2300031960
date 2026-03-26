// Experiment 04 - PostLab: Countdown timer API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/events', (req, res) => {
  const now = new Date();
  res.json([
    { name: 'Project Deadline', date: '2025-12-31', daysLeft: Math.ceil((new Date('2025-12-31') - now) / 86400000) },
    { name: 'Mid Exam', date: '2025-09-15', daysLeft: Math.ceil((new Date('2025-09-15') - now) / 86400000) },
    { name: 'Lab Submission', date: '2025-08-30', daysLeft: Math.ceil((new Date('2025-08-30') - now) / 86400000) },
  ]);
});

app.listen(5000, () => console.log('PostLab server on port 5000'));
