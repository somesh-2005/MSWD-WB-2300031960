// Experiment 20 - PostLab: Advanced Gallery with Likes & Tags
import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/gallery';

export default function App() {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [lightbox, setLightbox] = useState(null);

  const load = () => {
    const url = filterTag ? `${API}?tag=${filterTag}` : API;
    fetch(url).then(r => r.json()).then(setImages);
  };

  useEffect(() => { load(); }, [filterTag]);

  const upload = () => {
    const form = new FormData();
    form.append('image', file);
    form.append('title', title);
    form.append('tags', tags);
    fetch(API, { method: 'POST', body: form }).then(() => { load(); setFile(null); setTitle(''); setTags(''); });
  };

  const like = (id) => fetch(`${API}/${id}/like`, { method: 'POST' }).then(load);
  const del = (id) => fetch(`${API}/${id}`, { method: 'DELETE' }).then(load);

  const allTags = [...new Set(images.flatMap(i => i.tags || []))];

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 20 - PostLab: Gallery with Likes & Tags</h1>
      <div style={{ border: '2px dashed #ccc', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} />
        <button onClick={upload} disabled={!file}>Upload</button>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        {['', ...allTags].map(t => (
          <button key={t} onClick={() => setFilterTag(t)} style={{ margin: '2px', padding: '4px 12px', background: filterTag === t ? '#333' : '#eee', color: filterTag === t ? '#fff' : '#333' }}>
            {t || 'All'}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
        {images.map(img => (
          <div key={img.id} style={{ border: '1px solid #eee', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <img src={img.url} alt={img.title} style={{ width: '100%', height: '160px', objectFit: 'cover', cursor: 'zoom-in' }} onClick={() => setLightbox(img)} />
            <div style={{ padding: '0.75rem' }}>
              <strong>{img.title}</strong>
              <div style={{ margin: '4px 0' }}>
                {(img.tags || []).map(t => <span key={t} style={{ marginRight: '4px', fontSize: '0.75rem', background: '#e0f0ff', padding: '2px 6px', borderRadius: '10px' }}>#{t}</span>)}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                <button onClick={() => like(img.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem' }}>❤️ {img.likes}</button>
                <button onClick={() => del(img.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <img src={lightbox.url} alt={lightbox.title} style={{ maxHeight: '85vh', maxWidth: '90vw', borderRadius: '8px' }} />
        </div>
      )}
    </div>
  );
}
