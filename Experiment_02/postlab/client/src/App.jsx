// Experiment 02 - PostLab: Reusable Course Card Component
import React from 'react' 
import { useState, useEffect } from 'react';

function Badge({ label, color }) {
  return <span style={{ background: color, color: '#fff', padding: '2px 8px', borderRadius: '12px', marginLeft: '8px', fontSize: '0.8rem' }}>{label}</span>;
}

function CourseCard({ name, instructor, credits, students }) {
  return (
    <div style={{ border: '2px solid #3498db', padding: '1rem', margin: '1rem 0', borderRadius: '10px' }}>
      <h2>{name} <Badge label={`${credits} Credits`} color="#3498db" /></h2>
      <p>👨‍🏫 Instructor: {instructor}</p>
      <p>👩‍🎓 Students: {students} <Badge label="Enrolled" color="#2ecc71" /></p>
    </div>
  );
}

export default function App() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/courses')
      .then(r => r.json()).then(setCourses);
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 02 - PostLab: Course Dashboard</h1>
      {courses.map(c => <CourseCard key={c.id} {...c} />)}
    </div>
  );
}
