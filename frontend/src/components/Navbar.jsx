import { Link, NavLink, useNavigate } from 'react-router-dom';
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
        <NavLink to="/" end>Courses</NavLink>
        {user?.role === 'student' && <NavLink to="/dashboard">My learning</NavLink>}
        {user?.role === 'instructor' && <NavLink to="/instructor">My courses</NavLink>}
        {user ? (
          <>
            <span className="muted">{user.name} ({user.role})</span>
            <button className="btn btn-outline" onClick={logout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <Link to="/register" className="btn">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
