// Experiment 08 - InLab: Update & Delete with MongoDB
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab08');

const bookSchema = new mongoose.Schema({ title: String, author: String, year: Number });
const Book = mongoose.model('Book', bookSchema);

app.get('/api/books', async (req, res) => res.json(await Book.find()));
app.post('/api/books', async (req, res) => res.status(201).json(await new Book(req.body).save()));
app.put('/api/books/:id', async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
});
app.delete('/api/books/:id', async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(5000, () => console.log('Server on port 5000'));
