// Experiment 20 - InLab: Image Gallery API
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
const upload = multer({ storage, fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith('image/')) });

let gallery = [];

app.get('/api/gallery', (req, res) => res.json(gallery));
app.post('/api/gallery', upload.single('image'), (req, res) => {
  const img = {
    id: Date.now(),
    title: req.body.title || 'Untitled',
    description: req.body.description || '',
    filename: req.file.filename,
    url: `http://localhost:5000/uploads/${req.file.filename}`,
    size: req.file.size,
    uploadedAt: new Date().toISOString()
  };
  gallery.push(img);
  res.status(201).json(img);
});
app.delete('/api/gallery/:id', (req, res) => {
  const img = gallery.find(g => g.id === parseInt(req.params.id));
  if (img) {
    try { fs.unlinkSync(`uploads/${img.filename}`); } catch (e) {}
    gallery = gallery.filter(g => g.id !== parseInt(req.params.id));
  }
  res.json({ message: 'Deleted' });
});

app.listen(5000, () => console.log('Gallery API on port 5000'));
