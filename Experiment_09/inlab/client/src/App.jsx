// Experiment 09 - InLab: Controlled Form Components
import React from 'react' 
import { useState, useEffect } from 'react';

const initialForm = { name: '', email: '', age: '' };

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState([]);
  const [success, setSuccess] = useState('');

  const load = () => fetch('http://localhost:5000/api/registrations').then(r => r.json()).then(setSubmitted);
  useEffect(() => { load(); }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@')) e.email = 'Invalid email';
    if (form.age && (form.age < 1 || form.age > 120)) e.age = 'Invalid age';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, age: +form.age })
    }).then(r => r.json()).then(d => {
      if (d.error) { setErrors({ api: d.error }); return; }
      setSuccess(d.message); setForm(initialForm); load();
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '500px' }}>
      <h1>Experiment 09 - InLab: React Forms</h1>
      {success && <p style={{ color: 'green' }}>✅ {success}</p>}
      {['name', 'email', 'age'].map(f => (
        <div key={f} style={{ marginBottom: '0.75rem' }}>
          <label>{f.charAt(0).toUpperCase() + f.slice(1)}:</label>
          <input type={f === 'age' ? 'number' : 'text'} value={form[f]}
            onChange={e => setForm({ ...form, [f]: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '6px', marginTop: '4px' }} />
          {errors[f] && <span style={{ color: 'red', fontSize: '0.85rem' }}>{errors[f]}</span>}
        </div>
      ))}
      <button onClick={handleSubmit} style={{ padding: '8px 20px' }}>Register</button>
      <h3 style={{ marginTop: '2rem' }}>Registrations ({submitted.length})</h3>
      <ul>{submitted.map(r => <li key={r.id}>{r.name} - {r.email}</li>)}</ul>
    </div>
  );
}
