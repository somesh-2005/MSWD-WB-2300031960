// Experiment 21 - PostLab: Full Blog with Stats Dashboard
// npm install react-router-dom
import React from 'react' 
import { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

const AuthContext = createContext();
const API = 'http://localhost:5000/api';

function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null);
  const login = (tok, data) => { localStorage.setItem('token', tok); localStorage.setItem('user', JSON.stringify(data)); setToken(tok); setUser(data); };
  const logout = () => { localStorage.clear(); setToken(''); setUser(null); };
  return <AuthContext.Provider value={{ token, user, login, logout }}>{children}</AuthContext.Provider>;
}

function NavBar() {
  const { user, logout } = useContext(AuthContext);
  return (
    <nav style={{ background: '#1a1a2e', padding: '1rem 2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Link to="/" style={{ color: '#e94560', fontWeight: 'bold', textDecoration: 'none', fontSize: '1.3rem' }}>✍️ Blog</Link>
      <Link to="/posts" style={{ color: '#ccc', textDecoration: 'none' }}>Posts</Link>
      {user && <Link to="/stats" style={{ color: '#ccc', textDecoration: 'none' }}>📊 Stats</Link>}
      {user ? (
        <>
          <Link to="/create" style={{ color: '#4ecca3', textDecoration: 'none', marginLeft: 'auto' }}>+ New Post</Link>
          <span style={{ color: '#ccc' }}>👤 {user.username}</span>
          <button onClick={logout} style={{ background: '#e94560', color: '#fff', border: 'none', padding: '4px 12px', cursor: 'pointer', borderRadius: '4px' }}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginLeft: 'auto', color: '#4ecca3', textDecoration: 'none' }}>Login</Link>
          <Link to="/register" style={{ color: '#4ecca3', textDecoration: 'none' }}>Register</Link>
        </>
      )}
    </nav>
  );
}

function Stats() {
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`${API}/stats`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setStats);
  }, []);

  if (!stats) return <p style={{ padding: '2rem' }}>Loading stats...</p>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '800px', margin: '0 auto' }}>
      <h1>📊 Blog Statistics</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {[['Total Posts', stats.totalPosts, '#3498db'], ['Total Users', stats.totalUsers, '#2ecc71'], ['Total Views', stats.totalViews, '#e74c3c']].map(([label, val, color]) => (
          <div key={label} style={{ background: color, color: '#fff', padding: '1.5rem', borderRadius: '10px', textAlign: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '2.5rem' }}>{val}</h2>
            <p style={{ margin: 0 }}>{label}</p>
          </div>
        ))}
      </div>
      <h2>🏆 Top Posts by Likes</h2>
      {stats.topPosts.map((p, i) => (
        <div key={p._id} style={{ display: 'flex', alignItems: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem', marginRight: '1rem' }}>{['🥇', '🥈', '🥉'][i]}</span>
          <div style={{ flex: 1 }}>
            <Link to={`/posts/${p._id}`} style={{ color: '#2c3e50', fontWeight: 'bold' }}>{p.title}</Link>
            <p style={{ margin: 0, color: '#888', fontSize: '0.85rem' }}>by {p.author}</p>
          </div>
          <span>❤️ {p.likes} | 👁️ {p.views}</span>
        </div>
      ))}
    </div>
  );
}

function PostList() {
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState({});
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams({ page, limit: 6, ...(q && { q }) });
    fetch(`${API}/posts?${params}`).then(r => r.json()).then(d => { setPosts(d.posts); setMeta(d); });
  }, [q, page]);

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '2rem' }}>
        <input placeholder="🔍 Search..." value={q} onChange={e => { setQ(e.target.value); setPage(1); }} style={{ flex: 1, padding: '10px', fontSize: '1rem' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
        {(posts || []).map(p => (
          <div key={p._id} style={{ border: '1px solid #eee', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <span style={{ fontSize: '0.8rem', background: '#e0f7fa', padding: '2px 8px', borderRadius: '10px' }}>{p.category}</span>
            <h3 style={{ margin: '8px 0' }}><Link to={`/posts/${p._id}`} style={{ color: '#1a1a2e', textDecoration: 'none' }}>{p.title}</Link></h3>
            <p style={{ color: '#666', fontSize: '0.9rem', margin: '0 0 12px' }}>{p.content?.substring(0, 100)}...</p>
            <div style={{ color: '#888', fontSize: '0.85rem', display: 'flex', gap: '1rem' }}>
              <span>by {p.author}</span>
              <span>❤️ {p.likes}</span>
              <span>👁️ {p.views}</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginTop: '2rem' }}>
        <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
        <span style={{ padding: '4px 16px' }}>Page {page} of {meta.totalPages}</span>
        <button onClick={() => setPage(p => p + 1)} disabled={page >= meta.totalPages}>›</button>
      </div>
    </div>
  );
}

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const submit = () => {
    fetch(`${API}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(r => r.json()).then(d => { if (d.token) { login(d.token, { username: d.username, role: d.role }); navigate('/posts'); } });
  };
  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: '3rem auto', fontFamily: 'Arial' }}>
      <h2>Login</h2>
      {['username', 'password'].map(f => <input key={f} type={f === 'password' ? 'password' : 'text'} placeholder={f} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} />)}
      <button onClick={submit} style={{ width: '100%', padding: '12px', background: '#1a1a2e', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '6px' }}>Login</button>
    </div>
  );
}

function Register() {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();
  const submit = () => {
    fetch(`${API}/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(r => r.json()).then(() => navigate('/login'));
  };
  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: '3rem auto', fontFamily: 'Arial' }}>
      <h2>Register</h2>
      {['username', 'password'].map(f => <input key={f} type={f === 'password' ? 'password' : 'text'} placeholder={f} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }} />)}
      <button onClick={submit} style={{ width: '100%', padding: '12px', background: '#4ecca3', color: '#1a1a2e', border: 'none', cursor: 'pointer', borderRadius: '6px', fontWeight: 'bold' }}>Register</button>
    </div>
  );
}

function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '', category: 'General', tags: '' });
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const submit = () => {
    fetch(`${API}/posts`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) }) })
      .then(r => r.json()).then(d => d._id && navigate(`/posts/${d._id}`));
  };
  return (
    <div style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto', fontFamily: 'Arial' }}>
      <h1>New Post</h1>
      <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={{ display: 'block', width: '100%', padding: '12px', marginBottom: '12px', boxSizing: 'border-box', fontSize: '1.1rem' }} />
      <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px' }}>
        {['General', 'Tech', 'Tutorial', 'News'].map(c => <option key={c}>{c}</option>)}
      </select>
      <textarea placeholder="Content..." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows="12" style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', boxSizing: 'border-box', fontSize: '1rem' }} />
      <input placeholder="Tags (comma separated)" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '12px', boxSizing: 'border-box' }} />
      <button onClick={submit} style={{ padding: '12px 40px', background: '#4ecca3', color: '#1a1a2e', border: 'none', cursor: 'pointer', borderRadius: '6px', fontWeight: 'bold', fontSize: '1rem' }}>Publish</button>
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
      .then(load); setComment('');
  };
  const del = () => { if (!window.confirm('Delete?')) return; fetch(`${API}/posts/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }).then(() => navigate('/posts')); };

  if (!post) return <p style={{ padding: '2rem' }}>Loading...</p>;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial' }}>
      <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#3498db', marginBottom: '1rem' }}>← Back</button>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>{post.title}</h1>
      <p style={{ color: '#888', marginBottom: '1.5rem' }}>by {post.author} | {post.category} | 👁️ {post.views} views | {new Date(post.createdAt).toLocaleDateString()}</p>
      {user?.username === post.author && (
        <div style={{ marginBottom: '1rem' }}>
          <button onClick={del} style={{ color: 'red', border: '1px solid red', background: '#fff', padding: '4px 12px', cursor: 'pointer', borderRadius: '4px' }}>Delete Post</button>
        </div>
      )}
      <div style={{ lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '2rem', whiteSpace: 'pre-wrap' }}>{post.content}</div>
      <button onClick={like} style={{ padding: '8px 24px', background: '#e74c3c', color: '#fff', border: 'none', borderRadius: '20px', cursor: 'pointer', marginBottom: '2rem' }}>❤️ Like ({post.likes})</button>
      <h3>💬 Comments ({post.comments?.length || 0})</h3>
      {(post.comments || []).map((c, i) => (
        <div key={i} style={{ background: '#f9f9f9', padding: '12px', borderRadius: '8px', marginBottom: '8px' }}>
          <strong style={{ color: '#2c3e50' }}>{c.author}</strong>: {c.text}
        </div>
      ))}
      {token && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '1rem' }}>
          <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Write a comment..." style={{ flex: 1, padding: '10px' }} onKeyDown={e => e.key === 'Enter' && addComment()} />
          <button onClick={addComment} style={{ padding: '10px 20px', background: '#3498db', color: '#fff', border: 'none', cursor: 'pointer' }}>Post</button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<div style={{ padding: '4rem', textAlign: 'center', fontFamily: 'Arial' }}><h1>📰 MERN Blog - Capstone</h1><Link to="/posts" style={{ padding: '12px 32px', background: '#1a1a2e', color: '#fff', textDecoration: 'none', borderRadius: '6px', display: 'inline-block', marginTop: '1rem' }}>Explore Posts →</Link></div>} />
          <Route path="/posts" element={<PostList />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
