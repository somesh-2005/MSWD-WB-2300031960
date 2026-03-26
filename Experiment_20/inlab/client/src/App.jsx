// Experiment 20 - InLab: Image Gallery React App
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [lightbox, setLightbox] = useState(null);

  const load = () => fetch('http://localhost:5000/api/gallery').then(r => r.json()).then(setImages);
  useEffect(() => { load(); }, []);

  const upload = () => {
    if (!file) return;
    const form = new FormData();
    form.append('image', file);
    form.append('title', title);
    form.append('description', desc);
    fetch('http://localhost:5000/api/gallery', { method: 'POST', body: form })
      .then(() => { load(); setFile(null); setTitle(''); setDesc(''); });
  };

  const del = (id) => {
    if (window.confirm('Delete this image?'))
      fetch(`http://localhost:5000/api/gallery/${id}`, { method: 'DELETE' }).then(load);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 20 - InLab: Image Gallery</h1>
      <div style={{ border: '2px dashed #ccc', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} style={{ display: 'block', marginBottom: '8px' }} />
        <input placeholder="Image title" value={title} onChange={e => setTitle(e.target.value)} style={{ marginRight: '8px', padding: '6px' }} />
        <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} style={{ marginRight: '8px', padding: '6px' }} />
        <button onClick={upload} disabled={!file} style={{ padding: '6px 16px' }}>Upload</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {images.map(img => (
          <div key={img.id} style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}>
            <img src={img.url} alt={img.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} onClick={() => setLightbox(img)} />
            <div style={{ padding: '0.75rem' }}>
              <strong>{img.title}</strong>
              <p style={{ margin: '4px 0', fontSize: '0.85rem', color: '#666' }}>{img.description}</p>
              <button onClick={() => del(img.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ textAlign: 'center' }}>
            <img src={lightbox.url} alt={lightbox.title} style={{ maxHeight: '80vh', maxWidth: '90vw', borderRadius: '8px' }} />
            <h3 style={{ color: '#fff', margin: '1rem 0 0' }}>{lightbox.title}</h3>
          </div>
        </div>
      )}
    </div>
  );
}
