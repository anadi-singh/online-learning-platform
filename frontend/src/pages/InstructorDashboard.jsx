import { useEffect, useState } from 'react';
import { getInstructorCourses } from '../api/api';

export default function InstructorDashboard() {
  const [items, setItems] = useState([]);
  useEffect(() => { getInstructorCourses().then(setItems); }, []);
  const toGrade = items.reduce((s, c) => s + c.ungraded, 0);

  return (
    <div>
      <h2>My courses</h2>
      <div className="stats">
        <div className="stat"><strong>{items.length}</strong>courses</div>
        <div className="stat"><strong>{toGrade}</strong>submissions to grade</div>
      </div>
      {items.map((c) => (
        <div className="row" key={c.id}>
          <div className="row-main">
            <h3>{c.title}<span className={`badge ${c.status}`}>{c.status}</span></h3>
            <span className="muted">{c.students} students enrolled</span>
          </div>
          <span className={c.ungraded ? 'todo' : 'muted'}>{c.ungraded} to grade</span>
        </div>
      ))}
    </div>
  );
}
