import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyEnrollments } from '../api/api';
import ProgressBar from '../components/ProgressBar';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  useEffect(() => { getMyEnrollments().then(setItems); }, []);
  const average = items.length ? Math.round(items.reduce((s, e) => s + e.progress, 0) / items.length) : 0;

  return (
    <div>
      <h2>My learning</h2>
      <div className="stats">
        <div className="stat"><strong>{items.length}</strong>courses enrolled</div>
        <div className="stat"><strong>{average}%</strong>average progress</div>
      </div>
      {items.length === 0 && <p className="empty">You have not enrolled in a course yet. <Link to="/">Browse the catalog</Link></p>}
      {items.map((e) => (
        <div className="row" key={e.id}>
          <div className="row-main">
            <h3>{e.title}</h3>
            <ProgressBar value={e.progress} />
            <span className="muted">{e.progress}% complete</span>
          </div>
          <Link to={`/courses/${e.courseId}`} className="btn">Continue</Link>
        </div>
      ))}
    </div>
  );
}
