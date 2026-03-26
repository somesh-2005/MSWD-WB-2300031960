// Experiment 06 - PostLab: Employee Manager
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ empId: '', name: '', department: 'IT', salary: '' });
  const [msg, setMsg] = useState('');

  const load = () => fetch('http://localhost:5000/api/employees').then(r => r.json()).then(setEmployees);
  useEffect(() => { load(); }, []);

  const submit = () => {
    fetch('http://localhost:5000/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, salary: +form.salary })
    }).then(r => r.json()).then(d => {
      if (d.error) { setMsg(`❌ ${d.error}`); return; }
      setMsg('✅ Employee added!'); load();
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 06 - PostLab: Employee DB</h1>
      {msg && <p>{msg}</p>}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {['empId','name','salary'].map(f => (
          <input key={f} placeholder={f} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} />
        ))}
        <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
          {['HR','IT','Finance','Marketing'].map(d => <option key={d}>{d}</option>)}
        </select>
        <button onClick={submit}>Add Employee</button>
      </div>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Emp ID</th><th>Name</th><th>Dept</th><th>Salary</th><th>Active</th></tr></thead>
        <tbody>
          {employees.map(e => (
            <tr key={e._id}>
              <td>{e.empId}</td><td>{e.name}</td><td>{e.department}</td>
              <td>₹{e.salary}</td><td>{e.isActive ? '✅' : '❌'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
