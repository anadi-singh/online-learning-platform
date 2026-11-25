import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await register(form.name, form.email, form.password, form.role);
      signIn(data);
      navigate(data.user.role === 'instructor' ? '/instructor' : '/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth">
      <aside className="auth-aside"><h2>Start learning today</h2><p>Create a student account to enroll, or an instructor account to teach.</p></aside>
      <div className="form-box">
      <h2>Create account</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit}>
        <label>Name<input value={form.name} onChange={set('name')} required /></label>
        <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
        <label>Password<input type="password" value={form.password} onChange={set('password')} required minLength={6} /></label>
        <label>I am a
          <select value={form.role} onChange={set('role')}>
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
        </label>
        <button className="btn" type="submit">Sign up</button>
      </form>
      <p>Already registered? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}
