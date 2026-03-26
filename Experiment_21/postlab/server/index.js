// Experiment 21 - PostLab: Enhanced Blog with Stats & Admin
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/mern_blog_post');

const SECRET = 'blog_post_secret';

const userSchema = new mongoose.Schema({ username: String, password: String, role: { type: String, default: 'user' } });
const postSchema = new mongoose.Schema({
  title: String, content: String, author: String, authorId: String,
  category: { type: String, default: 'General' }, tags: [String],
  likes: { type: Number, default: 0 }, views: { type: Number, default: 0 },
  published: { type: Boolean, default: true },
  comments: [{ author: String, text: String, createdAt: { type: Date, default: Date.now } }],
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Post = mongoose.model('Post', postSchema);

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try { req.user = jwt.verify(token, SECRET); next(); } catch { res.status(401).json({ error: 'Invalid token' }); }
};

app.post('/api/register', async (req, res) => {
  try { res.status(201).json(await new User(req.body).save()); }
  catch (e) { res.status(400).json({ error: e.message }); }
});

app.post('/api/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username, password: req.body.password });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, username: user.username, role: user.role }, SECRET, { expiresIn: '24h' });
  res.json({ token, username: user.username, role: user.role });
});

app.get('/api/posts', async (req, res) => {
  const { q, category, page = 1, limit = 10 } = req.query;
  let filter = { published: true };
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  const total = await Post.countDocuments(filter);
  const posts = await Post.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(parseInt(limit));
  res.json({ posts, total, page: parseInt(page), totalPages: Math.ceil(total / limit) });
});

app.get('/api/posts/:id', async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true });
  res.json(post);
});

app.post('/api/posts', auth, async (req, res) => {
  res.status(201).json(await new Post({ ...req.body, author: req.user.username, authorId: req.user.id }).save());
});

app.put('/api/posts/:id', auth, async (req, res) => {
  const post = await Post.findOneAndUpdate({ _id: req.params.id, authorId: req.user.id }, req.body, { new: true });
  post ? res.json(post) : res.status(403).json({ error: 'Forbidden' });
});

app.delete('/api/posts/:id', auth, async (req, res) => {
  const filter = req.user.role === 'admin' ? { _id: req.params.id } : { _id: req.params.id, authorId: req.user.id };
  await Post.findOneAndDelete(filter);
  res.json({ message: 'Deleted' });
});

app.post('/api/posts/:id/like', async (req, res) => {
  res.json(await Post.findByIdAndUpdate(req.params.id, { $inc: { likes: 1 } }, { new: true }));
});

app.post('/api/posts/:id/comment', auth, async (req, res) => {
  res.json(await Post.findByIdAndUpdate(req.params.id, {
    $push: { comments: { author: req.user.username, text: req.body.text } }
  }, { new: true }));
});

app.get('/api/stats', auth, async (req, res) => {
  const totalPosts = await Post.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalViews = await Post.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]);
  const topPosts = await Post.find().sort({ likes: -1 }).limit(3);
  res.json({ totalPosts, totalUsers, totalViews: totalViews[0]?.total || 0, topPosts });
});

app.listen(5000, () => console.log('Enhanced Blog API on port 5000'));
