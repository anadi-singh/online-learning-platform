export const courses = [
  { id: 1, title: 'Intro to Web Development', description: 'HTML, CSS and JavaScript from scratch.', instructor: 'Dr. Meyer',
    modules: [
      { id: 1, title: 'HTML Basics', deadline: '2026-12-10', lessons: ['What is HTML?', 'Tags and elements', 'Forms'] },
      { id: 2, title: 'CSS Basics', deadline: '2026-12-20', lessons: ['Selectors', 'Flexbox'] },
    ] },
  { id: 2, title: 'Databases with PostgreSQL', description: 'Design and query relational databases.', instructor: 'Prof. Weber',
    modules: [{ id: 3, title: 'SQL Fundamentals', deadline: '2027-01-05', lessons: ['SELECT', 'JOINs', 'Indexes'] }] },
  { id: 3, title: 'React for Beginners', description: 'Build modern UIs with React.', instructor: 'Dr. Meyer',
    modules: [{ id: 4, title: 'Components', deadline: '2027-01-15', lessons: ['JSX', 'Props', 'State'] }] },
];
export const enrollments = [
  { id: 1, courseId: 1, title: 'Intro to Web Development', progress: 60 },
  { id: 2, courseId: 3, title: 'React for Beginners', progress: 20 },
];
export const instructorCourses = [
  { id: 1, title: 'Intro to Web Development', status: 'published', students: 24, ungraded: 5 },
  { id: 3, title: 'React for Beginners', status: 'draft', students: 0, ungraded: 0 },
];
