// Experiment 16 - PostLab: Multi-file upload with Multer
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');

const app = express();
app.use(cors());
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
app.use('/uploads', express.static('uploads'));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });
const documents = [];

app.post('/api/documents', upload.array('files', 5), (req, res) => {
  const category = req.body.category || 'general';
  const uploaded = req.files.map((f, i) => ({
    id: documents.length + i + 1,
    name: f.originalname,
    filename: f.filename,
    category,
    size: f.size,
    url: `http://localhost:5000/uploads/${f.filename}`,
    uploadedAt: new Date().toISOString()
  }));
  documents.push(...uploaded);
  res.status(201).json({ message: `${uploaded.length} file(s) uploaded`, files: uploaded });
});

app.get('/api/documents', (req, res) => {
  const { category } = req.query;
  res.json(category ? documents.filter(d => d.category === category) : documents);
});

app.listen(5000, () => console.log('Multi-upload server on port 5000'));
