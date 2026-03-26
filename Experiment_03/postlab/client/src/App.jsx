// Experiment 03 - PostLab: React Calculator with State
import React from 'react' 
import { useState } from 'react';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [op, setOp] = useState('+');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const calculate = () => {
    fetch('http://localhost:5000/api/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ a: parseFloat(a), b: parseFloat(b), op })
    }).then(r => r.json()).then(d => {
      setResult(d.result);
      setHistory(prev => [`${d.expression} = ${d.result}`, ...prev.slice(0, 4)]);
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 03 - PostLab: Calculator</h1>
      <div>
        <input type="number" value={a} onChange={e => setA(e.target.value)} placeholder="A" style={{ width: '80px' }} />
        <select value={op} onChange={e => setOp(e.target.value)} style={{ margin: '0 0.5rem' }}>
          {['+', '-', '*', '/'].map(o => <option key={o}>{o}</option>)}
        </select>
        <input type="number" value={b} onChange={e => setB(e.target.value)} placeholder="B" style={{ width: '80px' }} />
        <button onClick={calculate} style={{ marginLeft: '1rem' }}>=</button>
      </div>
      {result !== null && <h2>Result: {result}</h2>}
      <h3>History:</h3>
      <ul>{history.map((h, i) => <li key={i}>{h}</li>)}</ul>
    </div>
  );
}
