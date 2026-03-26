// Experiment 04 - InLab: useEffect for live clock
import React from 'react' 
import { useState, useEffect } from 'react';

function useClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

export default function App() {
  const time = useClock();
  const [serverTime, setServerTime] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/time')
      .then(r => r.json()).then(setServerTime);
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'monospace' }}>
      <h1>Experiment 04 - InLab: React Hooks</h1>
      <h2>🕒 Local Clock: {time.toLocaleTimeString()}</h2>
      <p>Date: {time.toLocaleDateString()}</p>
      <hr />
      {serverTime && (
        <>
          <h3>Server Time: {serverTime.time}</h3>
          <p>Server Date: {serverTime.date}</p>
        </>
      )}
    </div>
  );
}
