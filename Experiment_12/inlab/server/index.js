// Experiment 12 - InLab: Full CRUD Todo API with MongoDB
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab12_todos');

const todoSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
const Todo = mongoose.model('Todo', todoSchema);

app.get('/api/todos', async (req, res) => res.json(await Todo.find().sort({ createdAt: -1 })));
app.post('/api/todos', async (req, res) => res.status(201).json(await new Todo({ text: req.body.text }).save()));
app.put('/api/todos/:id', async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(todo);
});
app.delete('/api/todos/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});
app.delete('/api/todos', async (req, res) => {
  await Todo.deleteMany({ completed: true });
  res.json({ message: 'Completed todos cleared' });
});

app.listen(5000, () => console.log('Todo API on port 5000'));
