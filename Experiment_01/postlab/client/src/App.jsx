// Experiment 01 - PostLab: React App fetching quote and server info
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [info, setInfo] = useState(null);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/info')
      .then(r => r.json()).then(setInfo);
  }, []);

  const fetchQuote = () => {
    fetch('http://localhost:5000/api/quote')
      .then(r => r.json()).then(d => setQuote(d.quote));
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 01 - PostLab</h1>
      {info && (
        <table border="1" cellPadding="8">
          <tbody>
            {Object.entries(info).map(([k, v]) => (
              <tr key={k}><td><b>{k}</b></td><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      )}
      <br />
      <button onClick={fetchQuote}>Get Random Quote</button>
      {quote && <blockquote style={{ color: '#555', fontStyle: 'italic' }}>{quote}</blockquote>}
    </div>
  );
}
