// Experiment 18 - InLab: Search API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const items = [
  { id: 1, name: 'JavaScript Basics', category: 'Programming', author: 'John', year: 2022 },
  { id: 2, name: 'React Complete Guide', category: 'Frontend', author: 'Sarah', year: 2023 },
  { id: 3, name: 'Node.js Essentials', category: 'Backend', author: 'Mike', year: 2021 },
  { id: 4, name: 'MongoDB in Action', category: 'Database', author: 'Lisa', year: 2022 },
  { id: 5, name: 'Express.js Cookbook', category: 'Backend', author: 'Tom', year: 2023 },
  { id: 6, name: 'CSS Grid Mastery', category: 'Frontend', author: 'Emma', year: 2022 },
  { id: 7, name: 'TypeScript Handbook', category: 'Programming', author: 'Alice', year: 2023 },
  { id: 8, name: 'GraphQL API Design', category: 'Backend', author: 'Bob', year: 2021 },
];

app.get('/api/books', (req, res) => {
  const { q, category, year } = req.query;
  let result = items;
  if (q) result = result.filter(i => i.name.toLowerCase().includes(q.toLowerCase()) || i.author.toLowerCase().includes(q.toLowerCase()));
  if (category) result = result.filter(i => i.category === category);
  if (year) result = result.filter(i => i.year === parseInt(year));
  res.json({ results: result, count: result.length });
});

app.listen(5000, () => console.log('Search API on port 5000'));
