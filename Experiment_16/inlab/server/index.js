// Experiment 16 - InLab: File Upload with Multer
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use('/uploads', express.static('uploads'));

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif'];
    allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('Only images allowed'));
  }
});

const uploadedFiles = [];

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const fileInfo = {
    id: uploadedFiles.length + 1,
    originalName: req.file.originalname,
    filename: req.file.filename,
    size: req.file.size,
    url: `http://localhost:5000/uploads/${req.file.filename}`,
    uploadedAt: new Date().toISOString()
  };
  uploadedFiles.push(fileInfo);
  res.status(201).json({ message: 'Uploaded!', file: fileInfo });
});

app.get('/api/files', (req, res) => res.json(uploadedFiles));

app.listen(5000, () => console.log('File upload server on port 5000'));
