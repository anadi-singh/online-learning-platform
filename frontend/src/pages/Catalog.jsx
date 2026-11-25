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
      <h2>Course catalog</h2>
      <input className="search" placeholder="Search courses..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="grid">
        {shown.map((c) => <CourseCard key={c.id} course={c} />)}
      </div>
      {shown.length === 0 && <p className="muted">No courses found.</p>}
    </div>
  );
}
