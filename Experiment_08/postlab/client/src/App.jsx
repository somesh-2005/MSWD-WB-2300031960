// Experiment 08 - PostLab: Contacts Manager
import React from 'react' 
import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/contacts';
const empty = { name: '', phone: '', email: '' };

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => fetch(API).then(r => r.json()).then(setContacts);
  useEffect(() => { load(); }, []);

  const save = () => {
    const url = editId ? `${API}/${editId}` : API;
    const method = editId ? 'PUT' : 'POST';
    fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(() => { load(); setForm(empty); setEditId(null); });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 08 - PostLab: Contacts</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        {['name','phone','email'].map(f => (
          <input key={f} placeholder={f} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} />
        ))}
        <button onClick={save}>{editId ? 'Update' : 'Add'}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {contacts.map(c => (
          <div key={c._id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem' }}>
            <h3>👤 {c.name}</h3>
            <p>📞 {c.phone}</p>
            <p>📧 {c.email}</p>
            <button onClick={() => { setForm({ name: c.name, phone: c.phone, email: c.email }); setEditId(c._id); }}>Edit</button>
            <button onClick={() => fetch(`${API}/${c._id}`, { method: 'DELETE' }).then(load)} style={{ marginLeft: '8px', color: 'red' }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
