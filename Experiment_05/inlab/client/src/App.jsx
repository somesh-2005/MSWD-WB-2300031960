// Experiment 05 - InLab: Test REST API with React UI
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', value: '' });
  const [editId, setEditId] = useState(null);

  const load = () => fetch('http://localhost:5000/api/items').then(r => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const save = () => {
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `http://localhost:5000/api/items/${editId}` : 'http://localhost:5000/api/items';
    fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: form.name, value: parseFloat(form.value) }) })
      .then(() => { load(); setForm({ name: '', value: '' }); setEditId(null); });
  };

  const del = (id) => fetch(`http://localhost:5000/api/items/${id}`, { method: 'DELETE' }).then(load);
  const edit = (item) => { setForm({ name: item.name, value: item.value }); setEditId(item.id); };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 05 - InLab: REST CRUD</h1>
      <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Value" value={form.value} onChange={e => setForm({ ...form, value: e.target.value })} style={{ marginLeft: '0.5rem' }} />
      <button onClick={save} style={{ marginLeft: '0.5rem' }}>{editId ? 'Update' : 'Add'}</button>
      <table border="1" cellPadding="8" style={{ marginTop: '1rem', width: '100%' }}>
        <thead><tr><th>ID</th><th>Name</th><th>Value</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td><td>{item.name}</td><td>{item.value}</td>
              <td>
                <button onClick={() => edit(item)}>Edit</button>
                <button onClick={() => del(item.id)} style={{ marginLeft: '0.5rem', color: 'red' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
