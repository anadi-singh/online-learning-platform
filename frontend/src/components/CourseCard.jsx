import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  return (
    <div className="card">
      <h3>{course.title}</h3>
      <p className="muted">{course.instructor}</p>
      <p>{course.description}</p>
      <Link to={`/courses/${course.id}`} className="btn">View course</Link>
    </div>
  );
}
