// Experiment 13 - InLab: JWT Authentication React
import React from 'react' 
import { useState } from 'react';

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  const login = () => {
    setError('');
    fetch('http://localhost:5000/api/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    }).then(r => r.json()).then(d => {
      if (d.error) { setError(d.error); return; }
      setToken(d.token); setUser(d.user);
    });
  };

  const getProfile = () => {
    fetch('http://localhost:5000/api/profile', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setProfile);
  };

  const logout = () => { setToken(''); setUser(null); setProfile(null); };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '500px' }}>
      <h1>Experiment 13 - InLab: JWT Auth</h1>
      {!user ? (
        <div>
          <input placeholder="Username (admin/user)" value={username} onChange={e => setUsername(e.target.value)} style={{ display: 'block', marginBottom: '8px', width: '100%', padding: '6px' }} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ display: 'block', marginBottom: '8px', width: '100%', padding: '6px' }} />
          <button onClick={login}>Login</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <p style={{ color: '#888' }}>Hints: admin/admin123 or user/user123</p>
        </div>
      ) : (
        <div>
          <p>✅ Logged in as <strong>{user.username}</strong> ({user.role})</p>
          <p style={{ fontSize: '0.8rem', color: '#888', wordBreak: 'break-all' }}>Token: {token.substring(0, 40)}...</p>
          <button onClick={getProfile} style={{ marginRight: '8px' }}>Get Profile</button>
          <button onClick={logout} style={{ color: 'red' }}>Logout</button>
          {profile && (
            <div style={{ marginTop: '1rem', padding: '1rem', background: '#f0f0f0', borderRadius: '6px' }}>
              <pre>{JSON.stringify(profile, null, 2)}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
