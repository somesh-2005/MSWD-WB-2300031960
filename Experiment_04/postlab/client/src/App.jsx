// Experiment 04 - PostLab: Event countdown using useEffect
import React from 'react' 
import { useState, useEffect } from 'react';

function useEvents() {
  const [events, setEvents] = useState([]);
  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then(r => r.json()).then(setEvents);
  }, []);
  return events;
}

export default function App() {
  const events = useEvents();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 04 - PostLab: Event Countdown</h1>
      <p>⏱ Seconds elapsed on page: {tick}</p>
      {events.map((e, i) => (
        <div key={i} style={{ border: '1px solid #ccc', padding: '1rem', margin: '0.5rem', borderRadius: '8px' }}>
          <h3>{e.name}</h3>
          <p>📅 {e.date}</p>
          <p>⏳ Days Left: <strong style={{ color: e.daysLeft < 30 ? 'red' : 'green' }}>{e.daysLeft}</strong></p>
        </div>
      ))}
    </div>
  );
}
