import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      signIn(data);
      navigate(data.user.role === 'instructor' ? '/instructor' : '/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth">
      <aside className="auth-aside"><h2>Welcome back</h2><p>Pick up your courses where you left off.</p></aside>
      <div className="form-box">
      <h2>Log in</h2>
      <p className="muted">Mock mode: any email works. Use an email containing "instructor" to log in as an instructor.</p>
      {error && <p className="error">{error}</p>}
      <form onSubmit={submit}>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        <button className="btn" type="submit">Log in</button>
      </form>
      <p>No account? <Link to="/register">Sign up</Link></p>
      </div>
    </div>
  );
}
