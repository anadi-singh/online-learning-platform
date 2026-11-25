import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyEnrollments } from '../api/api';
import ProgressBar from '../components/ProgressBar';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  useEffect(() => { getMyEnrollments().then(setItems); }, []);

  return (
    <div>
      <h2>My learning</h2>
      {items.length === 0 && <p className="muted">You have not enrolled in any course yet. <Link to="/">Browse courses</Link></p>}
      {items.map((e) => (
        <div className="card" key={e.id}>
          <h3>{e.title}</h3>
          <ProgressBar value={e.progress} />
          <p className="muted">{e.progress}% complete</p>
          <Link to={`/courses/${e.courseId}`} className="btn">Continue</Link>
        </div>
      ))}
    </div>
  );
}
