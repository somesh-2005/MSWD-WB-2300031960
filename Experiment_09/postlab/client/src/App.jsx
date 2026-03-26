// Experiment 09 - PostLab: Multi-step Survey Form
import React from 'react' 
import { useState } from 'react';

const steps = [
  { fields: ['name', 'email'], label: 'Personal Info' },
  { fields: ['rating', 'feedback'], label: 'Feedback' },
  { fields: ['recommend'], label: 'Recommendation' },
];

export default function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', rating: '5', feedback: '', recommend: 'yes' });
  const [done, setDone] = useState(false);

  const next = () => setStep(s => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep(s => Math.max(s - 1, 0));

  const submit = () => {
    fetch('http://localhost:5000/api/survey', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
    }).then(() => setDone(true));
  };

  if (done) return <div style={{ padding: '2rem', fontFamily: 'Arial' }}><h1>✅ Thank you for your feedback!</h1></div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial', maxWidth: '500px' }}>
      <h1>Experiment 09 - PostLab: Survey ({step + 1}/{steps.length})</h1>
      <h2>{steps[step].label}</h2>
      {steps[step].fields.map(f => (
        <div key={f} style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>{f}:</label>
          {f === 'recommend' ? (
            <select value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}>
              <option value="yes">Yes</option><option value="no">No</option><option value="maybe">Maybe</option>
            </select>
          ) : f === 'rating' ? (
            <input type="range" min="1" max="10" value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} />
          ) : f === 'feedback' ? (
            <textarea value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} rows="3" style={{ width: '100%' }} />
          ) : (
            <input value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} style={{ width: '100%', padding: '6px' }} />
          )}
        </div>
      ))}
      <div style={{ display: 'flex', gap: '8px' }}>
        {step > 0 && <button onClick={prev}>Back</button>}
        {step < steps.length - 1 ? <button onClick={next}>Next</button> : <button onClick={submit}>Submit</button>}
      </div>
    </div>
  );
}
