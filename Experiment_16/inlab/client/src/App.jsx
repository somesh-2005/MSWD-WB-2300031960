// Experiment 16 - InLab: File Upload with FormData
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');

  const load = () => fetch('http://localhost:5000/api/files').then(r => r.json()).then(setFiles);
  useEffect(() => { load(); }, []);

  const upload = () => {
    if (!file) return;
    setUploading(true);
    const form = new FormData();
    form.append('file', file);
    fetch('http://localhost:5000/api/upload', { method: 'POST', body: form })
      .then(r => r.json())
      .then(d => {
        setMsg(d.error ? `❌ ${d.error}` : `✅ ${d.message}`);
        setUploading(false);
        load();
      });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '600px' }}>
      <h1>Experiment 16 - InLab: File Upload</h1>
      <div style={{ border: '2px dashed #ccc', padding: '2rem', borderRadius: '8px', textAlign: 'center', marginBottom: '1rem' }}>
        <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
        {file && <p>Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)</p>}
        <button onClick={upload} disabled={!file || uploading} style={{ padding: '8px 24px', marginTop: '8px' }}>
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </div>
      {msg && <p>{msg}</p>}
      <h2>Uploaded Files ({files.length})</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {files.map(f => (
          <div key={f.id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
            <img src={f.url} alt={f.originalName} style={{ width: '100%', height: '100px', objectFit: 'cover' }} />
            <div style={{ padding: '0.5rem', fontSize: '0.8rem' }}>
              <p style={{ margin: 0 }}>{f.originalName}</p>
              <p style={{ margin: 0, color: '#888' }}>{(f.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
