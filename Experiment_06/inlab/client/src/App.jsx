// Experiment 06 - InLab: Add and list students from MongoDB
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', rollNo: '', marks: '' });
  const [error, setError] = useState('');

  const load = () => fetch('http://localhost:5000/api/students').then(r => r.json()).then(setStudents);
  useEffect(() => { load(); }, []);

  const submit = () => {
    setError('');
    fetch('http://localhost:5000/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, marks: +form.marks })
    }).then(r => r.json()).then(data => {
      if (data.error) { setError(data.error); return; }
      load(); setForm({ name: '', rollNo: '', marks: '' });
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 06 - InLab: MongoDB Schema</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Roll No" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} style={{ margin: '0 0.5rem' }} />
      <input type="number" placeholder="Marks" value={form.marks} onChange={e => setForm({ ...form, marks: e.target.value })} />
      <button onClick={submit} style={{ marginLeft: '0.5rem' }}>Add Student</button>
      <table border="1" cellPadding="8" style={{ marginTop: '1rem', width: '100%' }}>
        <thead><tr><th>Name</th><th>Roll No</th><th>Marks</th><th>Added</th></tr></thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td><td>{s.rollNo}</td><td>{s.marks}</td>
              <td>{new Date(s.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
