// Experiment 17 - InLab: Pagination Component
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({});
  const limit = 10;

  useEffect(() => {
    fetch(`http://localhost:5000/api/students?page=${page}&limit=${limit}`)
      .then(r => r.json()).then(res => { setData(res.data); setMeta(res); });
  }, [page]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 17 - InLab: Pagination</h1>
      <p>Showing {data.length} of {meta.totalItems} students | Page {meta.currentPage} of {meta.totalPages}</p>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1rem' }}>
        <thead style={{ background: '#f0f0f0' }}>
          <tr><th>#</th><th>Name</th><th>Score</th><th>Grade</th></tr>
        </thead>
        <tbody>
          {data.map(s => (
            <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.score}</td><td>{s.grade}</td></tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <button onClick={() => setPage(1)} disabled={!meta.hasPrev}>«</button>
        <button onClick={() => setPage(p => p - 1)} disabled={!meta.hasPrev}>‹ Prev</button>
        {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(p => (
          <button key={p} onClick={() => setPage(p)} style={{ background: p === page ? '#333' : '#eee', color: p === page ? '#fff' : '#333', fontWeight: p === page ? 'bold' : 'normal' }}>{p}</button>
        ))}
        <button onClick={() => setPage(p => p + 1)} disabled={!meta.hasNext}>Next ›</button>
        <button onClick={() => setPage(meta.totalPages)} disabled={!meta.hasNext}>»</button>
      </div>
    </div>
  );
}
