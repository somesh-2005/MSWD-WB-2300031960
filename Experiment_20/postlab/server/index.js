// Experiment 20 - PostLab: Gallery with likes and tags
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
app.use('/uploads', express.static('uploads'));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, fileFilter: (req, f, cb) => cb(null, f.mimetype.startsWith('image/')) });

let gallery = [];

app.get('/api/gallery', (req, res) => {
  const { tag } = req.query;
  const result = tag ? gallery.filter(g => g.tags && g.tags.includes(tag)) : gallery;
  res.json(result.sort((a, b) => b.likes - a.likes));
});

app.post('/api/gallery', upload.single('image'), (req, res) => {
  const img = {
    id: Date.now(),
    title: req.body.title || 'Untitled',
    tags: req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : [],
    filename: req.file.filename,
    url: `http://localhost:5000/uploads/${req.file.filename}`,
    likes: 0,
    uploadedAt: new Date().toISOString()
  };
  gallery.push(img);
  res.status(201).json(img);
});

app.post('/api/gallery/:id/like', (req, res) => {
  const img = gallery.find(g => g.id === parseInt(req.params.id));
  if (img) img.likes++;
  res.json(img);
});

app.delete('/api/gallery/:id', (req, res) => {
  gallery = gallery.filter(g => g.id !== parseInt(req.params.id));
  res.json({ message: 'Deleted' });
});

app.listen(5000, () => console.log('Gallery+ API on port 5000'));
