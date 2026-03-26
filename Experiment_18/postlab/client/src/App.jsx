// Experiment 18 - PostLab: Advanced Employee Search
import React from 'react' 
import { useState, useEffect, useCallback } from 'react';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [count, setCount] = useState(0);
  const [filters, setFilters] = useState({ q: '', department: '', city: '', minSalary: '', maxSalary: '', sort: '' });

  const search = useCallback(() => {
    const params = new URLSearchParams(Object.fromEntries(Object.entries(filters).filter(([, v]) => v)));
    fetch(`http://localhost:5000/api/employees?${params}`)
      .then(r => r.json()).then(d => { setEmployees(d.data); setCount(d.count); });
  }, [filters]);

  useEffect(() => { search(); }, [search]);

  const update = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 18 - PostLab: Employee Search</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '1rem' }}>
        <input placeholder="🔍 Search name" value={filters.q} onChange={e => update('q', e.target.value)} style={{ padding: '8px', gridColumn: '1 / -1' }} />
        <select value={filters.department} onChange={e => update('department', e.target.value)} style={{ padding: '6px' }}>
          <option value="">All Departments</option>
          {['HR','IT','Finance','Marketing','Operations'].map(d => <option key={d}>{d}</option>)}
        </select>
        <select value={filters.city} onChange={e => update('city', e.target.value)} style={{ padding: '6px' }}>
          <option value="">All Cities</option>
          {['Hyderabad','Mumbai','Delhi','Bangalore','Chennai'].map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={filters.sort} onChange={e => update('sort', e.target.value)} style={{ padding: '6px' }}>
          <option value="">Sort by Default</option>
          <option value="salary">Sort by Salary</option>
          <option value="name">Sort by Name</option>
        </select>
        <input type="number" placeholder="Min Salary" value={filters.minSalary} onChange={e => update('minSalary', e.target.value)} style={{ padding: '6px' }} />
        <input type="number" placeholder="Max Salary" value={filters.maxSalary} onChange={e => update('maxSalary', e.target.value)} style={{ padding: '6px' }} />
        <button onClick={() => setFilters({ q: '', department: '', city: '', minSalary: '', maxSalary: '', sort: '' })}>Clear Filters</button>
      </div>
      <p><strong>{count} employees found</strong></p>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#f0f0f0' }}>
          <tr><th>Name</th><th>Department</th><th>City</th><th>Salary</th><th>Exp</th></tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id}>
              <td>{e.name}</td><td>{e.department}</td><td>{e.city}</td>
              <td>₹{e.salary.toLocaleString()}</td><td>{e.experience} yrs</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
