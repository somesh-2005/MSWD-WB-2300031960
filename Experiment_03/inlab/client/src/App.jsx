// Experiment 03 - InLab: State & Event Handling - Counter App
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState('black');

  useEffect(() => {
    fetch('http://localhost:5000/api/count')
      .then(r => r.json()).then(d => setCount(d.count));
  }, []);

  const updateCount = (action) => {
    fetch('http://localhost:5000/api/count', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action })
    }).then(r => r.json()).then(d => {
      setCount(d.count);
      setColor(d.count > 0 ? 'green' : d.count < 0 ? 'red' : 'black');
    });
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>Experiment 03 - InLab: Counter</h1>
      <h2 style={{ fontSize: '4rem', color }}>Count: {count}</h2>
      <button onClick={() => updateCount('decrement')} style={{ margin: '0.5rem', padding: '0.5rem 1.5rem' }}>-</button>
      <button onClick={() => updateCount('reset')} style={{ margin: '0.5rem', padding: '0.5rem 1.5rem' }}>Reset</button>
      <button onClick={() => updateCount('increment')} style={{ margin: '0.5rem', padding: '0.5rem 1.5rem' }}>+</button>
    </div>
  );
}
