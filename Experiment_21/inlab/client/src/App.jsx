// Experiment 21 - InLab: Full MERN Blog - Frontend
// npm install react-router-dom
import React from 'react' 
import { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

const AuthContext = createContext();
const API = 'http://localhost:5000/api';

function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(localStorage.getItem('username'));

  const login = (tok, username) => { localStorage.setItem('token', tok); localStorage.setItem('username', username); setToken(tok); setUser(username); };
  const logout = () => { localStorage.clear(); setToken(null); setUser(null); };

  return <AuthContext.Provider value={{ token, user, login, logout }}>{children}</AuthContext.Provider>;
}

function NavBar() {
  const { user, logout } = useContext(AuthContext);
  return (
    <nav style={{ background: '#2c3e50', padding: '1rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#fff', fontWeight: 'bold', textDecoration: 'none', fontSize: '1.2rem' }}>📰 MERN Blog</Link>
      <Link to="/posts" style={{ color: '#ecf0f1', textDecoration: 'none' }}>Posts</Link>
      {user ? (
        <>
          <Link to="/create" style={{ color: '#2ecc71', textDecoration: 'none' }}>+ New Post</Link>
          <span style={{ marginLeft: 'auto', color: '#bdc3c7' }}>👤 {user}</span>
          <button onClick={logout} style={{ color: '#e74c3c', background: 'none', border: '1px solid #e74c3c', padding: '4px 12px', cursor: 'pointer', color: '#fff', borderColor: '#e74c3c' }}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginLeft: 'auto', color: '#3498db', textDecoration: 'none' }}>Login</Link>
          <Link to="/register" style={{ color: '#2ecc71', textDecoration: 'none' }}>Register</Link>
        </>
      )}
    </nav>
  );
}

function Home() {
  return (
    <div style={{ padding: '3rem', textAlign: 'center' }}>
      <h1>Welcome to MERN Blog</h1>
      <p>Experiment 21 - Full Stack MERN Capstone</p>
      <Link to="/posts" style={{ display: 'inline-block', marginTop: '1rem', padding: '12px 32px', background: '#3498db', color: '#fff', textDecoration: 'none', borderRadius: '6px' }}>Browse Posts →</Link>
    </div>
  );
}

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = () => {
    fetch(`${API}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(r => r.json()).then(d => {
        if (d.error) { setError(d.error); return; }
        login(d.token, d.username); navigate('/posts');
      });
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: '2rem auto' }}>
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {['username', 'password'].map(f => (
        <input key={f} type={f === 'password' ? 'password' : 'text'} placeholder={f}
          value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '8px', boxSizing: 'border-box' }} />
      ))}
      <button onClick={submit} style={{ width: '100%', padding: '10px', background: '#3498db', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>Login</button>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}

function Register() {
  const [form, setForm] = useState({ username: '', password: '', email: '' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const submit = () => {
    fetch(`${API}/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(r => r.json()).then(d => { if (d._id) { setMsg('Registered! Please login.'); setTimeout(() => navigate('/login'), 1500); } });
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: '2rem auto' }}>
      <h2>Register</h2>
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      {['username', 'email', 'password'].map(f => (
        <input key={f} type={f === 'password' ? 'password' : 'text'} placeholder={f}
          value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
          style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '8px', boxSizing: 'border-box' }} />
      ))}
      <button onClick={submit} style={{ width: '100%', padding: '10px', background: '#2ecc71', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>Register</button>
    </div>
  );
}

function PostList() {
  const [posts, setPosts] = useState([]);
  const [q, setQ] = useState('');

  const load = () => {
    const url = q ? `${API}/posts?q=${q}` : `${API}/posts`;
    fetch(url).then(r => r.json()).then(setPosts);
  };

  useEffect(() => { load(); }, [q]);

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
        <input placeholder="🔍 Search posts..." value={q} onChange={e => setQ(e.target.value)} style={{ flex: 1, padding: '10px', fontSize: '1rem' }} />
        <Link to="/create" style={{ padding: '10px 20px', background: '#2ecc71', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>+ New</Link>
      </div>
      {posts.map(p => (
        <div key={p._id} style={{ border: '1px solid #eee', borderRadius: '10px', padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
          <h2 style={{ margin: '0 0 8px' }}><Link to={`/posts/${p._id}`} style={{ color: '#2c3e50', textDecoration: 'none' }}>{p.title}</Link></h2>
          <p style={{ color: '#7f8c8d', margin: '0 0 8px', fontSize: '0.9rem' }}>by {p.author} | {p.category} | {new Date(p.createdAt).toLocaleDateString()}</p>
          <p style={{ color: '#555', margin: '0 0 12px' }}>{p.content.substring(0, 120)}...</p>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span>❤️ {p.likes}</span>
            <span>💬 {p.comments?.length || 0}</span>
            {(p.tags || []).map(t => <span key={t} style={{ background: '#e0f0ff', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem' }}>#{t}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}

function PostDetail() {
  const { id } = useParams();
  const { token, user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState('');
  const navigate = useNavigate();

  const load = () => fetch(`${API}/posts/${id}`).then(r => r.json()).then(setPost);
  useEffect(() => { load(); }, [id]);

  const like = () => fetch(`${API}/posts/${id}/like`, { method: 'POST' }).then(load);
  const addComment = () => {
    fetch(`${API}/posts/${id}/comment`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ text: comment }) })
      .then(load).then(() => setComment(''));
  };
  const del = () => {
    if (!window.confirm('Delete this post?')) return;
    fetch(`${API}/posts/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }).then(() => navigate('/posts'));
  };

  if (!post) return <p style={{ padding: '2rem' }}>Loading...</p>;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', border: 'none', background: 'none', cursor: 'pointer', color: '#3498db' }}>← Back</button>
      <h1>{post.title}</h1>
      <p style={{ color: '#7f8c8d' }}>by {post.author} | {post.category} | {new Date(post.createdAt).toLocaleDateString()}</p>
      {post.author === user && (
        <div style={{ marginBottom: '1rem' }}>
          <Link to={`/edit/${post._id}`} style={{ marginRight: '8px', color: '#f39c12' }}>✏️ Edit</Link>
          <button onClick={del} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>🗑️ Delete</button>
        </div>
      )}
      <p style={{ lineHeight: '1.8', fontSize: '1.05rem', color: '#333' }}>{post.content}</p>
      <button onClick={like} style={{ margin: '1rem 0', padding: '8px 20px', background: '#e74c3c', color: '#fff', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>❤️ Like ({post.likes})</button>
      <h3>Comments ({post.comments?.length || 0})</h3>
      {(post.comments || []).map((c, i) => (
        <div key={i} style={{ background: '#f9f9f9', padding: '0.75rem', borderRadius: '6px', marginBottom: '0.5rem' }}>
          <strong>{c.author}</strong>: {c.text}
        </div>
      ))}
      {token && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '1rem' }}>
          <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Add a comment..." style={{ flex: 1, padding: '8px' }} />
          <button onClick={addComment} style={{ padding: '8px 16px', background: '#3498db', color: '#fff', border: 'none', cursor: 'pointer' }}>Post</button>
        </div>
      )}
    </div>
  );
}

function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '', category: 'General', tags: '' });
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = () => {
    fetch(`${API}/posts`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) })
    }).then(r => r.json()).then(d => d._id && navigate(`/posts/${d._id}`));
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto' }}>
      <h1>Create New Post</h1>
      <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', boxSizing: 'border-box', fontSize: '1.1rem' }} />
      <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px' }}>
        {['General', 'Tech', 'Tutorial', 'News', 'Opinion'].map(c => <option key={c}>{c}</option>)}
      </select>
      <textarea placeholder="Content" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows="10" style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', boxSizing: 'border-box', fontSize: '1rem' }} />
      <input placeholder="Tags (comma separated)" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', boxSizing: 'border-box' }} />
      <button onClick={submit} style={{ padding: '12px 32px', background: '#2ecc71', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' }}>Publish Post</button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts" element={<PostList />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
