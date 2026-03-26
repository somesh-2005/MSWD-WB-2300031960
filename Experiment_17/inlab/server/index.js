// Experiment 17 - InLab: Pagination API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

// Generate 50 sample records
const data = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
  score: Math.floor(Math.random() * 100),
  grade: ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)]
}));

app.get('/api/students', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const paginatedData = data.slice(skip, skip + limit);
  res.json({
    data: paginatedData,
    currentPage: page,
    totalPages: Math.ceil(data.length / limit),
    totalItems: data.length,
    hasNext: page < Math.ceil(data.length / limit),
    hasPrev: page > 1
  });
});

app.listen(5000, () => console.log('Pagination API on port 5000'));
