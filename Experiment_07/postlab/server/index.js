// Experiment 07 - PostLab: Notes API with Read filtering
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab07post');

const noteSchema = new mongoose.Schema({
  title: String, content: String,
  tag: { type: String, default: 'general' },
  createdAt: { type: Date, default: Date.now }
});
const Note = mongoose.model('Note', noteSchema);

app.get('/api/notes', async (req, res) => {
  const filter = req.query.tag ? { tag: req.query.tag } : {};
  res.json(await Note.find(filter).sort({ createdAt: -1 }));
});
app.post('/api/notes', async (req, res) => res.status(201).json(await new Note(req.body).save()));

app.listen(5000, () => console.log('PostLab server on port 5000'));
