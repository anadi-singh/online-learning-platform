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
    setMsg('You are enrolled. Find this course under My learning.');
  };

  if (!course) return <p className="muted">Loading course...</p>;
  return (
    <div>
      <header className="course-head">
        <h1>{course.title}</h1>
        <p className="by">Taught by {course.instructor}</p>
        <p>{course.description}</p>
        {user?.role !== 'instructor' && <button className="btn" onClick={onEnroll}>Enroll in this course</button>}
        {msg && <p className="success">{msg}</p>}
      </header>
      <h2>Modules</h2>
      {course.modules.map((m) => (
        <div className="module" key={m.id}>
          <div className="module-top">
            <h3>{m.title}</h3>
            <span className="deadline">Due {m.deadline}</span>
          </div>
          <ul>{m.lessons.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
