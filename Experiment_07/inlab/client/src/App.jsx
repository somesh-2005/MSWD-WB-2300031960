// Experiment 07 - InLab: Create & Read Tasks
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });

  const load = () => fetch('http://localhost:5000/api/tasks').then(r => r.json()).then(setTasks);
  useEffect(() => { load(); }, []);

  const add = () => {
    fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    }).then(() => { load(); setForm({ title: '', description: '' }); });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 07 - InLab: Create & Read</h1>
      <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={{ marginRight: '8px' }} />
      <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ marginRight: '8px' }} />
      <button onClick={add}>Add Task</button>
      <ul style={{ marginTop: '1rem' }}>
        {tasks.map(t => (
          <li key={t._id} style={{ marginBottom: '0.5rem' }}>
            <strong>{t.title}</strong> - {t.description}
            <small style={{ color: '#888', marginLeft: '1rem' }}>{new Date(t.createdAt).toLocaleString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
