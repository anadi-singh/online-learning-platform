import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const logout = () => {
    signOut();
    navigate('/login');
  };
  return (
    <nav className="navbar">
      <Link to="/" className="brand">LearnHub</Link>
      <div className="nav-links">
        <Link to="/">Courses</Link>
        {user?.role === 'student' && <Link to="/dashboard">My Learning</Link>}
        {user?.role === 'instructor' && <Link to="/instructor">Instructor</Link>}
        {user ? (
          <>
            <span className="muted">{user.name} ({user.role})</span>
            <button className="btn btn-outline" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register" className="btn">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
