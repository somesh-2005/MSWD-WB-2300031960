// Experiment 16 - PostLab: Multi-file upload with categories
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [files, setFiles] = useState([]);
  const [category, setCategory] = useState('general');
  const [uploaded, setUploaded] = useState([]);
  const [filter, setFilter] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => {
    const url = filter ? `http://localhost:5000/api/documents?category=${filter}` : 'http://localhost:5000/api/documents';
    fetch(url).then(r => r.json()).then(setUploaded);
  };
  useEffect(() => { load(); }, [filter]);

  const upload = () => {
    const form = new FormData();
    Array.from(files).forEach(f => form.append('files', f));
    form.append('category', category);
    fetch('http://localhost:5000/api/documents', { method: 'POST', body: form })
      .then(r => r.json()).then(d => { setMsg(`✅ ${d.message}`); load(); });
  };

  const categories = ['general', 'images', 'docs', 'reports'];

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 16 - PostLab: Multi-File Upload</h1>
      <div style={{ border: '2px dashed #ccc', padding: '2rem', borderRadius: '8px', marginBottom: '1rem' }}>
        <input type="file" multiple onChange={e => setFiles(e.target.files)} style={{ display: 'block', marginBottom: '8px' }} />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ marginRight: '8px' }}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button onClick={upload} disabled={!files.length}>Upload {files.length} file(s)</button>
      </div>
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      <h3>Filter by Category:</h3>
      {['', ...categories].map(c => (
        <button key={c} onClick={() => setFilter(c)} style={{ marginRight: '4px', background: filter === c ? '#333' : '#eee', color: filter === c ? '#fff' : '#333', padding: '4px 10px' }}>
          {c || 'All'}
        </button>
      ))}
      <h3 style={{ marginTop: '1rem' }}>Files ({uploaded.length})</h3>
      {uploaded.map(f => (
        <div key={f.id} style={{ padding: '0.5rem', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span>📄</span>
          <span style={{ flex: 1 }}>{f.name}</span>
          <span style={{ background: '#e0f0ff', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem' }}>{f.category}</span>
          <span style={{ color: '#888', fontSize: '0.8rem' }}>{(f.size / 1024).toFixed(1)} KB</span>
        </div>
      ))}
    </div>
  );
}
