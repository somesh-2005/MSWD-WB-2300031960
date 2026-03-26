// Experiment 02 - InLab: React Components & Props
import React from 'react' 
import { useState, useEffect } from 'react';

function StudentCard({ name, grade }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '0.5rem', borderRadius: '8px' }}>
      <h3>{name}</h3>
      <p>Grade: <strong>{grade}</strong></p>
    </div>
  );
}

function StudentList({ students }) {
  return (
    <div>
      {students.map(s => <StudentCard key={s.id} name={s.name} grade={s.grade} />)}
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/students')
      .then(r => r.json()).then(setStudents);
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Experiment 02 - InLab: React Components & Props</h1>
      <StudentList students={students} />
    </div>
  );
}
