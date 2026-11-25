import { useEffect, useState } from 'react';
import { getInstructorCourses } from '../api/api';

export default function InstructorDashboard() {
  const [items, setItems] = useState([]);
  useEffect(() => { getInstructorCourses().then(setItems); }, []);

  return (
    <div>
      <h2>Instructor dashboard</h2>
      <p className="muted">Course creation form and grading queue will be added here.</p>
      {items.map((c) => (
        <div className="card" key={c.id}>
          <h3>{c.title} <span className="badge">{c.status}</span></h3>
          <p>{c.students} students | {c.ungraded} submissions to grade</p>
        </div>
      ))}
    </div>
  );
}
