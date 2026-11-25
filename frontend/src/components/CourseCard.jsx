import { Link } from 'react-router-dom';

const covers = ['#2b50f0', '#0f766e', '#7a3ff2', '#b4236b', '#1d4e89'];

export default function CourseCard({ course }) {
  const modules = course.modules?.length;
  return (
    <article className="course">
      <div className="cover" style={{ background: covers[course.id % covers.length] }} aria-hidden="true">
        <span>{course.title.charAt(0)}</span>
      </div>
      <div className="course-body">
        <h3>{course.title}</h3>
        <p className="by">{course.instructor}{modules ? `, ${modules} ${modules === 1 ? 'module' : 'modules'}` : ''}</p>
        <p>{course.description}</p>
        <Link to={`/courses/${course.id}`} className="btn">View course</Link>
      </div>
    </article>
  );
}
