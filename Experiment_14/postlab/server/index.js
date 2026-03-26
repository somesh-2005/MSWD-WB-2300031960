// Experiment 14 - PostLab: Blog API for routing
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const posts = [
  { id: 1, title: 'MERN Stack Guide', content: 'MERN stands for MongoDB, Express, React, Node.js...', author: 'Alice', category: 'Tech', date: '2024-01-15' },
  { id: 2, title: 'React Hooks Deep Dive', content: 'Hooks were introduced in React 16.8...', author: 'Bob', category: 'React', date: '2024-02-20' },
  { id: 3, title: 'MongoDB Schema Design', content: 'Good schema design is crucial...', author: 'Charlie', category: 'Database', date: '2024-03-10' },
];

app.get('/api/posts', (req, res) => res.json(posts));
app.get('/api/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  post ? res.json(post) : res.status(404).json({ error: 'Post not found' });
});
app.get('/api/categories', (req, res) => res.json([...new Set(posts.map(p => p.category))]));

app.listen(5000, () => console.log('Blog API on port 5000'));
