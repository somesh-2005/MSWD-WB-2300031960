// Experiment 14 - InLab: React Router Navigation
// npm install react-router-dom
import React from 'react' 
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

function NavBar() {
  return (
    <nav style={{ background: '#333', padding: '1rem', display: 'flex', gap: '1rem' }}>
      {[['/', 'Home'], ['/about', 'About'], ['/products', 'Products']].map(([to, label]) => (
        <Link key={to} to={to} style={{ color: '#fff', textDecoration: 'none' }}>{label}</Link>
      ))}
    </nav>
  );
}

function Home() {
  const [data, setData] = useState(null);
  useEffect(() => { fetch('http://localhost:5000/api/home').then(r => r.json()).then(setData); }, []);
  return data ? <div style={{ padding: '2rem' }}><h1>{data.title}</h1><p>{data.message}</p></div> : <p>Loading...</p>;
}

function About() {
  const [data, setData] = useState(null);
  useEffect(() => { fetch('http://localhost:5000/api/about').then(r => r.json()).then(setData); }, []);
  return data ? (
    <div style={{ padding: '2rem' }}>
      <h1>{data.title}</h1>
      <p>Founded: {data.founded}</p>
      <p>Team: {data.team.join(', ')}</p>
    </div>
  ) : <p>Loading...</p>;
}

function Products() {
  const [products, setProducts] = useState([]);
  useEffect(() => { fetch('http://localhost:5000/api/products').then(r => r.json()).then(setProducts); }, []);
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Products</h1>
      {products.map(p => (
        <div key={p.id} style={{ border: '1px solid #ddd', padding: '1rem', marginBottom: '0.5rem', borderRadius: '6px' }}>
          <strong>{p.name}</strong> - ${p.price}
          <Link to={`/products/${p.id}`} style={{ marginLeft: '1rem', color: '#3498db' }}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  useEffect(() => { fetch(`http://localhost:5000/api/products/${id}`).then(r => r.json()).then(setProduct); }, [id]);
  return product ? (
    <div style={{ padding: '2rem' }}>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h1>{product.name}</h1>
      <p>Price: ${product.price}</p>
      <p>{product.description}</p>
    </div>
  ) : <p>Loading...</p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="*" element={<div style={{ padding: '2rem' }}><h1>404 - Page Not Found</h1></div>} />
      </Routes>
    </BrowserRouter>
  );
}
