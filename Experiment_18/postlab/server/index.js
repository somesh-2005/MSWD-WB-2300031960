// Experiment 18 - PostLab: Advanced Search with MongoDB-like filtering
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const employees = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Heidi'][i % 8] + ` ${i + 1}`,
  department: ['HR', 'IT', 'Finance', 'Marketing', 'Operations'][i % 5],
  salary: Math.floor(Math.random() * 80000) + 30000,
  city: ['Hyderabad', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai'][i % 5],
  experience: Math.floor(Math.random() * 15) + 1
}));

app.get('/api/employees', (req, res) => {
  const { q, department, city, minSalary, maxSalary, sort } = req.query;
  let result = employees;
  if (q) result = result.filter(e => e.name.toLowerCase().includes(q.toLowerCase()));
  if (department) result = result.filter(e => e.department === department);
  if (city) result = result.filter(e => e.city === city);
  if (minSalary) result = result.filter(e => e.salary >= parseInt(minSalary));
  if (maxSalary) result = result.filter(e => e.salary <= parseInt(maxSalary));
  if (sort === 'salary') result = result.sort((a, b) => b.salary - a.salary);
  if (sort === 'name') result = result.sort((a, b) => a.name.localeCompare(b.name));
  res.json({ count: result.length, data: result });
});

app.listen(5000, () => console.log('Search API on port 5000'));
