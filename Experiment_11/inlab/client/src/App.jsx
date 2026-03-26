// Experiment 11 - InLab: POST requests using fetch
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [responses, setResponses] = useState([]);
  const [status, setStatus] = useState('');

  const load = () => fetch('http://localhost:5000/api/feedback').then(r => r.json()).then(setResponses);
  useEffect(() => { load(); }, []);

  const submit = () => {
    fetch('http://localhost:5000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message, rating })
    }).then(r => r.json()).then(d => {
      setStatus(`✅ ${d.message} (ID: ${d.id})`);
      setName(''); setMessage(''); setRating(5);
      load();
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '500px' }}>
      <h1>Experiment 11 - InLab: POST Requests</h1>
      <input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '8px', padding: '6px' }} />
      <textarea placeholder="Your message" value={message} onChange={e => setMessage(e.target.value)} rows="3" style={{ width: '100%', padding: '6px', marginBottom: '8px' }} />
      <label>Rating: {rating}/10 <input type="range" min="1" max="10" value={rating} onChange={e => setRating(+e.target.value)} /></label>
      <button onClick={submit} style={{ display: 'block', marginTop: '8px', padding: '8px 24px' }}>Submit</button>
      {status && <p style={{ color: 'green' }}>{status}</p>}
      <h3>All Feedback:</h3>
      {responses.map(r => (
        <div key={r.id} style={{ border: '1px solid #ddd', borderRadius: '6px', padding: '0.75rem', marginBottom: '0.5rem' }}>
          <strong>{r.name}</strong> - ⭐ {r.rating}/10
          <p style={{ margin: '4px 0' }}>{r.message}</p>
        </div>
      ))}
    </div>
  );
}
