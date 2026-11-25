import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { enroll, getCourse } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [msg, setMsg] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => { getCourse(id).then(setCourse); }, [id]);

  const onEnroll = async () => {
    if (!user) return navigate('/login');
    await enroll(id);
    setMsg('You are enrolled!');
  };

  if (!course) return <p>Loading...</p>;
  return (
    <div>
      <h2>{course.title}</h2>
      <p className="muted">by {course.instructor}</p>
      <p>{course.description}</p>
      {user?.role !== 'instructor' && <button className="btn" onClick={onEnroll}>Enroll</button>}
      {msg && <p className="success">{msg}</p>}
      <h3>Modules</h3>
      {course.modules.map((m) => (
        <div className="card" key={m.id}>
          <strong>{m.title}</strong> <span className="muted">(deadline: {m.deadline})</span>
          <ul>{m.lessons.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
