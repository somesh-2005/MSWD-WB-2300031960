// Experiment 17 - PostLab: Product Catalog with Pagination + Filters
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({});
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('id');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/categories').then(r => r.json()).then(setCategories);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams({ page, limit: 12, sort, ...(category && { category }) });
    fetch(`http://localhost:5000/api/products?${params}`)
      .then(r => r.json()).then(res => { setProducts(res.data); setMeta(res); });
  }, [page, category, sort]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 17 - PostLab: Product Catalog</h1>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <select value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
          <option value="id">Sort by ID</option>
          <option value="price">Sort by Price</option>
        </select>
        <span>Total: {meta.total} products</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', opacity: p.inStock ? 1 : 0.5 }}>
            <h4 style={{ margin: '0 0 4px' }}>{p.name}</h4>
            <p style={{ margin: '0 0 4px', color: '#3498db' }}>${p.price}</p>
            <span style={{ fontSize: '0.8rem', background: '#e0f0ff', padding: '2px 8px', borderRadius: '10px' }}>{p.category}</span>
            <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: p.inStock ? 'green' : 'red' }}>{p.inStock ? 'In Stock' : 'Out of Stock'}</p>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '4px' }}>
        <button onClick={() => setPage(1)} disabled={page === 1}>«</button>
        <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
        <span style={{ padding: '4px 16px' }}>Page {page} / {meta.totalPages}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={page === meta.totalPages}>›</button>
        <button onClick={() => setPage(meta.totalPages)} disabled={page === meta.totalPages}>»</button>
      </div>
    </div>
  );
}
