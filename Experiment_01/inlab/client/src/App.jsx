// Experiment 01 - InLab: Hello World React App
import React from 'react';   // ✅ FIX
import { useState, useEffect } from 'react';

export default function App() {
  const [message, setMessage] = useState('');
  const [greeting, setGreeting] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/')
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  const handleGreet = () => {
    fetch(`http://localhost:5000/api/greet/${name}`)
      .then(res => res.json())
      .then(data => setGreeting(data.message));
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 01 - InLab: Hello World</h1>
      <p><strong>Server Message:</strong> {message}</p>
      <hr />
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button onClick={handleGreet} style={{ marginLeft: '1rem' }}>Greet</button>
      {greeting && <p style={{ color: 'green' }}>{greeting}</p>}
    </div>
  );
}