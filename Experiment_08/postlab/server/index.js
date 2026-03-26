// Experiment 08 - PostLab: Contacts CRUD with soft delete
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab08post');

const contactSchema = new mongoose.Schema({
  name: String, phone: String, email: String,
  isDeleted: { type: Boolean, default: false },
  updatedAt: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', contactSchema);

app.get('/api/contacts', async (req, res) => res.json(await Contact.find({ isDeleted: false })));
app.post('/api/contacts', async (req, res) => res.status(201).json(await new Contact(req.body).save()));
app.put('/api/contacts/:id', async (req, res) => {
  const c = await Contact.findByIdAndUpdate(req.params.id, { ...req.body, updatedAt: new Date() }, { new: true });
  res.json(c);
});
app.delete('/api/contacts/:id', async (req, res) => {
  await Contact.findByIdAndUpdate(req.params.id, { isDeleted: true });
  res.json({ message: 'Soft deleted' });
});

app.listen(5000, () => console.log('Contacts API on port 5000'));
