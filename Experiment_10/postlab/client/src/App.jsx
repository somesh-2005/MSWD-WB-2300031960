// Experiment 10 - PostLab: Weather Dashboard using GET
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [cities, setCities] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/cities').then(r => r.json()).then(setCities);
  }, []);

  const fetchWeather = (city) => {
    setLoading(true);
    fetch(`http://localhost:5000/api/weather/${city}`)
      .then(r => r.json()).then(d => { setWeather(d); setLoading(false); });
  };

  const icons = { Sunny: '☀️', Cloudy: '☁️', Hot: '🔥', 'Partly Cloudy': '⛅' };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 10 - PostLab: Weather App</h1>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '2rem' }}>
        {cities.map(c => (
          <button key={c} onClick={() => fetchWeather(c)} style={{ padding: '8px 16px', textTransform: 'capitalize' }}>{c}</button>
        ))}
      </div>
      {loading && <p>Loading weather...</p>}
      {weather && !loading && (
        <div style={{ border: '2px solid #3498db', borderRadius: '12px', padding: '2rem', maxWidth: '300px' }}>
          <h2>{icons[weather.condition] || '🌤'} {weather.city}</h2>
          <p style={{ fontSize: '3rem', margin: '0' }}>{weather.temp}°C</p>
          <p>{weather.condition}</p>
          <p>💧 Humidity: {weather.humidity}%</p>
          <p>💨 Wind: {weather.wind} km/h</p>
        </div>
      )}
    </div>
  );
}
