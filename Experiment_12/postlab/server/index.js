// Experiment 12 - PostLab: Todo with priorities and categories
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab12post');

const todoSchema = new mongoose.Schema({
  text: String, completed: { type: Boolean, default: false },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  category: { type: String, default: 'general' },
  dueDate: Date,
  createdAt: { type: Date, default: Date.now }
});
const Todo = mongoose.model('Todo', todoSchema);

app.get('/api/todos', async (req, res) => res.json(await Todo.find().sort({ priority: -1, createdAt: -1 })));
app.post('/api/todos', async (req, res) => res.status(201).json(await new Todo(req.body).save()));
app.put('/api/todos/:id', async (req, res) => res.json(await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete('/api/todos/:id', async (req, res) => { await Todo.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); });

app.listen(5000, () => console.log('Advanced Todo API on port 5000'));
