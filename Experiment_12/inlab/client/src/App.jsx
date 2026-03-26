// Experiment 12 - InLab: Full CRUD Todo List
import React from 'react' 
import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/todos';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');

  const load = () => fetch(API).then(r => r.json()).then(setTodos);
  useEffect(() => { load(); }, []);

  const add = () => {
    if (!text.trim()) return;
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) })
      .then(() => { load(); setText(''); });
  };

  const toggle = (todo) => {
    fetch(`${API}/${todo._id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ completed: !todo.completed }) })
      .then(load);
  };

  const del = (id) => fetch(`${API}/${id}`, { method: 'DELETE' }).then(load);
  const clearDone = () => fetch(API, { method: 'DELETE' }).then(load);

  const filtered = todos.filter(t => filter === 'all' ? true : filter === 'done' ? t.completed : !t.completed);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '500px' }}>
      <h1>Experiment 12 - InLab: Todo List</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} placeholder="New todo..." style={{ flex: 1, padding: '8px' }} />
        <button onClick={add}>Add</button>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        {['all', 'active', 'done'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? '#333' : '#eee', color: filter === f ? '#fff' : '#333', padding: '4px 12px' }}>{f}</button>
        ))}
        <button onClick={clearDone} style={{ marginLeft: 'auto', color: 'red' }}>Clear Done</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtered.map(todo => (
          <li key={todo._id} style={{ display: 'flex', alignItems: 'center', padding: '8px', borderBottom: '1px solid #eee' }}>
            <input type="checkbox" checked={todo.completed} onChange={() => toggle(todo)} style={{ marginRight: '10px' }} />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1, color: todo.completed ? '#aaa' : '#333' }}>{todo.text}</span>
            <button onClick={() => del(todo._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>✕</button>
          </li>
        ))}
      </ul>
      <p style={{ color: '#888' }}>{todos.filter(t => !t.completed).length} items remaining</p>
    </div>
  );
}
