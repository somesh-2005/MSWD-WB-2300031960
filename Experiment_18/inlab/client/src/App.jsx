// Experiment 18 - InLab: Search & Filter
import React from 'react' 
import { useState, useEffect, useCallback } from 'react';

export default function App() {
  const [books, setBooks] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [count, setCount] = useState(0);

  const search = useCallback(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    fetch(`http://localhost:5000/api/books?${params}`)
      .then(r => r.json()).then(d => { setBooks(d.results); setCount(d.count); });
  }, [q, category]);

  useEffect(() => { search(); }, [search]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 18 - InLab: Search & Filter</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input
          placeholder="🔍 Search books or authors..."
          value={q}
          onChange={e => setQ(e.target.value)}
          style={{ flex: 1, padding: '8px', fontSize: '1rem' }}
        />
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '8px' }}>
          <option value="">All Categories</option>
          {['Programming', 'Frontend', 'Backend', 'Database'].map(c => <option key={c}>{c}</option>)}
        </select>
        <button onClick={() => { setQ(''); setCategory(''); }}>Clear</button>
      </div>
      <p style={{ color: '#888' }}>Found {count} result(s)</p>
      {books.map(b => (
        <div key={b.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '6px', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <strong>{b.name}</strong>
            <p style={{ margin: '4px 0 0', color: '#666' }}>by {b.author}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ background: '#e0f0ff', padding: '2px 10px', borderRadius: '10px', fontSize: '0.85rem' }}>{b.category}</span>
            <p style={{ margin: '4px 0 0', color: '#999', fontSize: '0.85rem' }}>{b.year}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
