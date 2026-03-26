// Experiment 14 - PostLab: Blog with React Router
// npm install react-router-dom
import React from 'react' 
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';

function NavBar() {
  return (
    <nav style={{ background: '#2c3e50', padding: '1rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.2rem' }}>📝 Blog</span>
      {[['/', 'Home'], ['/posts', 'Posts']].map(([to, label]) => (
        <Link key={to} to={to} style={{ color: '#ecf0f1', textDecoration: 'none' }}>{label}</Link>
      ))}
    </nav>
  );
}

function PostList() {
  const [posts, setPosts] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';

  useEffect(() => { fetch('http://localhost:5000/api/posts').then(r => r.json()).then(setPosts); }, []);

  const filtered = category ? posts.filter(p => p.category === category) : posts;
  const categories = [...new Set(posts.map(p => p.category))];

  return (
    <div style={{ padding: '2rem' }}>
      <h1>All Posts</h1>
      <div style={{ marginBottom: '1rem' }}>
        <button onClick={() => setSearchParams({})} style={{ marginRight: '4px' }}>All</button>
        {categories.map(c => <button key={c} onClick={() => setSearchParams({ category: c })} style={{ marginRight: '4px' }}>{c}</button>)}
      </div>
      {filtered.map(p => (
        <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', marginBottom: '1rem' }}>
          <h2><Link to={`/posts/${p.id}`} style={{ color: '#2c3e50' }}>{p.title}</Link></h2>
          <p style={{ color: '#7f8c8d' }}>By {p.author} | {p.category} | {p.date}</p>
          <p>{p.content.substring(0, 80)}...</p>
        </div>
      ))}
    </div>
  );
}

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => { fetch(`http://localhost:5000/api/posts/${id}`).then(r => r.json()).then(setPost); }, [id]);

  return post ? (
    <div style={{ padding: '2rem', maxWidth: '700px' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>← Back to Posts</button>
      <h1>{post.title}</h1>
      <p style={{ color: '#7f8c8d' }}>By {post.author} | {post.category} | {post.date}</p>
      <p style={{ lineHeight: '1.6' }}>{post.content}</p>
    </div>
  ) : <p>Loading...</p>;
}

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<div style={{ padding: '2rem' }}><h1>Welcome to the Blog!</h1><Link to="/posts">Browse Posts →</Link></div>} />
        <Route path="/posts" element={<PostList />} />
        <Route path="/posts/:id" element={<PostDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
