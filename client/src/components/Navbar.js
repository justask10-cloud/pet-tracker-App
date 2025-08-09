// src/components/Navbar.js
import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">Pet Tracker</Link>
        </div>
        <ul className="navbar-menu">
          {user ? (
            <>
              <li>
                <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Users
                </NavLink>
              </li>
              <li>
                <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
                  My Profile
                </NavLink>
              </li>
              <li>
                <button onClick={handleLogout} className="btn-logout">
                  Sign Out
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink to="/signup" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Signup
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>
      <style jsx>{`
        .navbar {
          position: fixed; /* fix to top */
          top: 0;
          left: 0;
          right: 0;
          height: 60px;
          background-color: #333;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 2rem;
          color: white;
          z-index: 1000;
        }
        .navbar-brand a {
          color: white;
          font-weight: bold;
          font-size: 1.5rem;
          text-decoration: none;
        }
        .navbar-menu {
          list-style: none;
          display: flex;
          gap: 1rem;
          margin: 0;
          padding: 0;
        }
        .navbar-menu li {
          display: flex;
          align-items: center;
        }
        .navbar-menu a {
          color: white;
          text-decoration: none;
          padding: 0.5rem 1rem;
          border-radius: 4px;
        }
        .navbar-menu a.active {
          background-color: #555;
        }
        .btn-logout {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          padding: 0.5rem 1rem;
          font-size: 1rem;
          border-radius: 4px;
        }
        .btn-logout:hover,
        .navbar-menu a:hover {
          background-color: #777;
        }
      `}</style>
    </>
  );
};

export default Navbar;
