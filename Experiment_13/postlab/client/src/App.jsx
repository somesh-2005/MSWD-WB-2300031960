// Experiment 13 - PostLab: Register + Login Flow
import React from 'react' 
import { useState } from 'react';

export default function App() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', password: '' });
  const [token, setToken] = useState('');
  const [me, setMe] = useState(null);
  const [msg, setMsg] = useState('');

  const submit = () => {
    const url = `http://localhost:5000/api/${mode}`;
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(r => r.json()).then(d => {
        if (d.error) { setMsg('❌ ' + d.error); return; }
        if (mode === 'register') { setMsg('✅ Registered! Now login.'); setMode('login'); }
        else { setToken(d.token); setMsg('✅ Logged in!'); }
      });
  };

  const getMe = () => {
    fetch('http://localhost:5000/api/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setMe);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '400px' }}>
      <h1>Experiment 13 - PostLab: Auth</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <button onClick={() => setMode('login')} style={{ background: mode === 'login' ? '#333' : '#eee', color: mode === 'login' ? '#fff' : '#333' }}>Login</button>
        <button onClick={() => setMode('register')} style={{ background: mode === 'register' ? '#333' : '#eee', color: mode === 'register' ? '#fff' : '#333' }}>Register</button>
      </div>
      <input placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '8px' }} />
      <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={{ display: 'block', width: '100%', padding: '8px', marginBottom: '8px' }} />
      <button onClick={submit} style={{ padding: '8px 24px' }}>{mode === 'login' ? 'Login' : 'Register'}</button>
      {msg && <p>{msg}</p>}
      {token && (
        <div style={{ marginTop: '1rem' }}>
          <button onClick={getMe}>Get My Info</button>
          {me && <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '6px', marginTop: '1rem' }}>{JSON.stringify(me, null, 2)}</pre>}
        </div>
      )}
    </div>
  );
}
