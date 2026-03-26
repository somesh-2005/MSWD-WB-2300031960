// Experiment 07 - PostLab: Notes with tag filtering
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', tag: 'general' });
  const [filterTag, setFilterTag] = useState('');
  const tags = ['general', 'work', 'personal', 'urgent'];

  const load = () => {
    const url = filterTag ? `http://localhost:5000/api/notes?tag=${filterTag}` : 'http://localhost:5000/api/notes';
    fetch(url).then(r => r.json()).then(setNotes);
  };

  useEffect(() => { load(); }, [filterTag]);

  const add = () => {
    fetch('http://localhost:5000/api/notes', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
    }).then(() => { load(); setForm({ title: '', content: '', tag: 'general' }); });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 07 - PostLab: Notes App</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Content" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
        <select value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })}>
          {tags.map(t => <option key={t}>{t}</option>)}
        </select>
        <button onClick={add}>Add</button>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        Filter: {['', ...tags].map(t => (
          <button key={t} onClick={() => setFilterTag(t)} style={{ margin: '2px', background: filterTag === t ? '#333' : '#eee', color: filterTag === t ? '#fff' : '#333' }}>
            {t || 'All'}
          </button>
        ))}
      </div>
      {notes.map(n => (
        <div key={n._id} style={{ border: '1px solid #ddd', padding: '0.75rem', borderRadius: '6px', marginBottom: '0.5rem' }}>
          <strong>{n.title}</strong> <span style={{ background: '#e0f0ff', padding: '1px 6px', borderRadius: '10px', fontSize: '0.8rem' }}>{n.tag}</span>
          <p style={{ margin: '4px 0', color: '#555' }}>{n.content}</p>
        </div>
      ))}
    </div>
  );
}
