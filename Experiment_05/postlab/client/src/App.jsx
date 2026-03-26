// Experiment 05 - PostLab: Product Manager React App
import React from 'react' 
import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/products';
const emptyForm = { name: '', price: '', category: '', stock: '' };

export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const load = () => fetch(API).then(r => r.json()).then(setProducts);
  useEffect(() => { load(); }, []);

  const save = () => {
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API}/${editId}` : API;
    fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, price: +form.price, stock: +form.stock }) })
      .then(() => { load(); setForm(emptyForm); setEditId(null); });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 05 - PostLab: Product Manager</h1>
      {['name','price','category','stock'].map(f => (
        <input key={f} placeholder={f} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} style={{ margin: '4px', padding: '4px' }} />
      ))}
      <button onClick={save}>{editId ? 'Update' : 'Add'} Product</button>
      <table border="1" cellPadding="8" style={{ marginTop: '1rem', width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Name</th><th>Price</th><th>Category</th><th>Stock</th><th>Actions</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td><td>${p.price}</td><td>{p.category}</td><td>{p.stock}</td>
              <td>
                <button onClick={() => { setForm({ name: p.name, price: p.price, category: p.category, stock: p.stock }); setEditId(p.id); }}>Edit</button>
                <button onClick={() => fetch(`${API}/${p.id}`, { method: 'DELETE' }).then(load)} style={{ color: 'red', marginLeft: '4px' }}>Del</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
