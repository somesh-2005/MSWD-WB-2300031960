// Experiment 10 - InLab: Fetch API GET Requests
import React from 'react' 
import { useState, useEffect } from 'react';

export default function App() {
  const [countries, setCountries] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('http://localhost:5000/api/countries')
      .then(r => r.json())
      .then(data => { setCountries(data); setLoading(false); });
  }, []);

  const search = () => {
    fetch(`http://localhost:5000/api/countries/${code}`)
      .then(r => r.json())
      .then(data => data.error ? alert(data.error) : setSelected(data));
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 10 - InLab: Fetch GET</h1>
      {loading ? <p>Loading...</p> : (
        <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr><th>Code</th><th>Country</th><th>Population</th><th>Continent</th></tr></thead>
          <tbody>{countries.map(c => <tr key={c.code}><td>{c.code}</td><td>{c.name}</td><td>{c.population.toLocaleString()}</td><td>{c.continent}</td></tr>)}</tbody>
        </table>
      )}
      <div style={{ marginTop: '1rem' }}>
        <input placeholder="Country code (e.g. IN)" value={code} onChange={e => setCode(e.target.value)} />
        <button onClick={search} style={{ marginLeft: '8px' }}>Search</button>
        {selected && <p style={{ color: 'green' }}>Found: {selected.name}, {selected.continent}</p>}
      </div>
    </div>
  );
}
