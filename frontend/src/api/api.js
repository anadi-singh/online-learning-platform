import { courses, enrollments, instructorCourses } from '../data/mock';

// Set to false once the backend endpoints exist
const USE_MOCK = true;
const delay = (v) => new Promise((r) => setTimeout(() => r(v), 200));

async function request(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

const mockUser = (email, name, role) => ({
  token: 'mock-token',
  user: { id: 1, name: name || email.split('@')[0], email, role: role || (email.includes('instructor') ? 'instructor' : 'student') },
});

export const login = (email, password) =>
  USE_MOCK ? delay(mockUser(email)) : request('/auth/login', { method: 'POST', body: { email, password } });
export const register = (name, email, password, role) =>
  USE_MOCK ? delay(mockUser(email, name, role)) : request('/auth/register', { method: 'POST', body: { name, email, password, role } });
export const getCourses = () => (USE_MOCK ? delay(courses) : request('/courses'));
export const getCourse = (id) =>
  USE_MOCK ? delay(courses.find((c) => c.id === Number(id))) : request(`/courses/${id}`);
export const enroll = (id) => (USE_MOCK ? delay({ ok: true }) : request(`/courses/${id}/enroll`, { method: 'POST' }));
export const getMyEnrollments = () => (USE_MOCK ? delay(enrollments) : request('/enrollments/me'));
export const getInstructorCourses = () => (USE_MOCK ? delay(instructorCourses) : request('/instructor/courses'));
