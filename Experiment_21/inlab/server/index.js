// Experiment 21 - InLab: Full MERN Blog - Backend
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/mern_blog');

const SECRET = 'blog_secret_key';

const userSchema = new mongoose.Schema({ username: String, password: String, email: String });
const postSchema = new mongoose.Schema({
  title: String, content: String, author: String, authorId: String,
  category: { type: String, default: 'General' },
  tags: [String], likes: { type: Number, default: 0 },
  comments: [{ author: String, text: String, createdAt: { type: Date, default: Date.now } }],
  createdAt: { type: Date, default: Date.now }, updatedAt: Date
});

const User = mongoose.model('User', userSchema);
const Post = mongoose.model('Post', postSchema);

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try { req.user = jwt.verify(token, SECRET); next(); }
  catch { res.status(401).json({ error: 'Invalid token' }); }
};

// Auth routes
app.post('/api/register', async (req, res) => {
  try { res.status(201).json(await new User(req.body).save()); }
  catch (e) { res.status(400).json({ error: e.message }); }
});
app.post('/api/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username, password: req.body.password });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, username: user.username }, SECRET, { expiresIn: '24h' });
  res.json({ token, username: user.username });
});

// Post routes
app.get('/api/posts', async (req, res) => {
  const { category, q } = req.query;
  let filter = {};
  if (category) filter.category = category;
  if (q) filter.title = { $regex: q, $options: 'i' };
  res.json(await Post.find(filter).sort({ createdAt: -1 }));
});
app.get('/api/posts/:id', async (req, res) => res.json(await Post.findById(req.params.id)));
app.post('/api/posts', auth, async (req, res) => {
  const post = await new Post({ ...req.body, author: req.user.username, authorId: req.user.id }).save();
  res.status(201).json(post);
});
app.put('/api/posts/:id', auth, async (req, res) => {
  const post = await Post.findOneAndUpdate({ _id: req.params.id, authorId: req.user.id }, { ...req.body, updatedAt: new Date() }, { new: true });
  post ? res.json(post) : res.status(403).json({ error: 'Forbidden' });
});
app.delete('/api/posts/:id', auth, async (req, res) => {
  await Post.findOneAndDelete({ _id: req.params.id, authorId: req.user.id });
  res.json({ message: 'Deleted' });
});
app.post('/api/posts/:id/like', async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, { $inc: { likes: 1 } }, { new: true });
  res.json(post);
});
app.post('/api/posts/:id/comment', auth, async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, {
    $push: { comments: { author: req.user.username, text: req.body.text } }
  }, { new: true });
  res.json(post);
});

app.listen(5000, () => console.log('Blog API on port 5000'));
