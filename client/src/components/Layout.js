import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children, user, onLogout }) => {
  const location = useLocation();

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">🐾 Pet Tracker</div>
        <ul className="navbar-links">
          <li>
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          </li>
          {user ? (
            <>
              <li>
                <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
              </li>
              <li>
                <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''}>My Profile</Link>
              </li>
              <li>
                <button className="btn-logout" onClick={onLogout}>Sign Out</button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>Sign In</Link>
              </li>
              <li>
                <Link to="/signup" className="btn-signup">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </nav>

      <main className="main-content">{children}</main>
    </>
  );
};

export default Layout;
