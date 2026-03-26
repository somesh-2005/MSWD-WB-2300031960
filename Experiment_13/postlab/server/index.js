// Experiment 13 - PostLab: Auth with MongoDB + JWT
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab13post');

const SECRET = 'lab13_secret';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try { req.user = jwt.verify(token, SECRET); next(); }
  catch { res.status(401).json({ error: 'Invalid token' }); }
};

app.post('/api/register', async (req, res) => {
  try {
    const user = await new User(req.body).save();
    res.status(201).json({ message: 'Registered', id: user._id });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.post('/api/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username, password: req.body.password });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, username: user.username, role: user.role }, SECRET, { expiresIn: '1h' });
  res.json({ token, username: user.username, role: user.role });
});

app.get('/api/me', auth, (req, res) => res.json(req.user));

app.listen(5000, () => console.log('Auth+DB server on port 5000'));
