// Experiment 12 - PostLab: Advanced Todo with Priority
import React from 'react' 
import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/todos';
const priorityColor = { high: '#e74c3c', medium: '#f39c12', low: '#2ecc71' };

export default function App() {
  const [todos, setTodos] = useState([]);
  const [form, setForm] = useState({ text: '', priority: 'medium', category: '' });

  const load = () => fetch(API).then(r => r.json()).then(setTodos);
  useEffect(() => { load(); }, []);

  const add = () => {
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(() => { load(); setForm({ text: '', priority: 'medium', category: '' }); });
  };

  const toggle = (t) => fetch(`${API}/${t._id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ completed: !t.completed }) }).then(load);
  const del = (id) => fetch(`${API}/${id}`, { method: 'DELETE' }).then(load);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '600px' }}>
      <h1>Experiment 12 - PostLab: Advanced Todos</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <input placeholder="Task..." value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} style={{ flex: 1 }} />
        <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ width: '120px' }} />
        <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <button onClick={add}>Add</button>
      </div>
      {todos.map(t => (
        <div key={t._id} style={{ display: 'flex', alignItems: 'center', padding: '10px', borderLeft: `4px solid ${priorityColor[t.priority]}`, marginBottom: '6px', background: '#f9f9f9', borderRadius: '4px' }}>
          <input type="checkbox" checked={t.completed} onChange={() => toggle(t)} style={{ marginRight: '10px' }} />
          <div style={{ flex: 1 }}>
            <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.text}</span>
            {t.category && <span style={{ marginLeft: '8px', fontSize: '0.8rem', background: '#e0e0e0', padding: '1px 6px', borderRadius: '10px' }}>{t.category}</span>}
          </div>
          <span style={{ fontSize: '0.75rem', color: priorityColor[t.priority], marginRight: '8px' }}>{t.priority}</span>
          <button onClick={() => del(t._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>✕</button>
        </div>
      ))}
    </div>
  );
}
