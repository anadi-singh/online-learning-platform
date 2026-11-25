import { useEffect, useState } from 'react';
import { getCourses } from '../api/api';
import CourseCard from '../components/CourseCard';

export default function Catalog() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  useEffect(() => { getCourses().then(setCourses); }, []);
  const shown = courses.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <section className="hero">
        <h1>Pick a course. Finish it. Get the certificate.</h1>
        <p>Watch lessons, hand in assignments, and track your progress in one place.</p>
        <input className="search" placeholder="Search by course title" aria-label="Search courses"
          value={search} onChange={(e) => setSearch(e.target.value)} />
      </section>
      <div className="section-title">
        <h2>All courses</h2>
        <span className="count">{shown.length} available</span>
      </div>
      <div className="grid">
        {shown.map((c) => <CourseCard key={c.id} course={c} />)}
      </div>
      {shown.length === 0 && <p className="empty">No course matches "{search}". Try a shorter title.</p>}
    </div>
  );
}
