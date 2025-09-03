import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
  const { user, dispatch } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav className="navigation">
      <div className="nav-brand">Student Life Cycle</div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/pomodoro">Pomodoro</Link>
        <Link to="/notes">Notes</Link>
      </div>
      <div className="nav-user">
        <span>Hello, {user.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navigation;