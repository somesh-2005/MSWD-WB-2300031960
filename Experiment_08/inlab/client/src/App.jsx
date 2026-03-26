// Experiment 08 - InLab: CRUD with Update & Delete
import React from 'react' 
import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/books';

export default function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', year: '' });
  const [editId, setEditId] = useState(null);

  const load = () => fetch(API).then(r => r.json()).then(setBooks);
  useEffect(() => { load(); }, []);

  const save = () => {
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API}/${editId}` : API;
    fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, year: +form.year }) })
      .then(() => { load(); setForm({ title: '', author: '', year: '' }); setEditId(null); });
  };

  const del = (id) => fetch(`${API}/${id}`, { method: 'DELETE' }).then(load);
  const edit = (b) => { setForm({ title: b.title, author: b.author, year: b.year }); setEditId(b._id); };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 08 - InLab: Update & Delete</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Author" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
        <input type="number" placeholder="Year" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
        <button onClick={save}>{editId ? 'Update' : 'Add'}</button>
        {editId && <button onClick={() => { setEditId(null); setForm({ title: '', author: '', year: '' }); }}>Cancel</button>}
      </div>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Title</th><th>Author</th><th>Year</th><th>Actions</th></tr></thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td><td>{b.author}</td><td>{b.year}</td>
              <td>
                <button onClick={() => edit(b)}>✏️</button>
                <button onClick={() => del(b._id)} style={{ color: 'red', marginLeft: '4px' }}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
