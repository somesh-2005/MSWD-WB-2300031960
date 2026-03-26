// Experiment 07 - InLab: Express + MongoDB Create & Read
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab07');

const taskSchema = new mongoose.Schema({ title: String, description: String, createdAt: { type: Date, default: Date.now } });
const Task = mongoose.model('Task', taskSchema);

app.get('/api/tasks', async (req, res) => res.json(await Task.find().sort({ createdAt: -1 })));
app.post('/api/tasks', async (req, res) => {
  const task = await new Task(req.body).save();
  res.status(201).json(task);
});

app.listen(5000, () => console.log('Server on port 5000'));
