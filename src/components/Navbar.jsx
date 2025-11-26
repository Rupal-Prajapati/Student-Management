import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar({ logoText, isDarkMode, toggleTheme }) {
  const favoriteCount = useSelector((state) => state.favorites.favorites.length);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Students', path: '/students' }, 
    { name: `Favorites (${favoriteCount})`, path: '/favorites' }, 
    { name: 'About', path: '/about' }, 
  ];

  return (
    <nav className={`navbar ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="navbar-logo">{logoText}</div>
      
      <div className="navbar-links">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => 
              isActive ? 'nav-link active-link' : 'nav-link'
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
      
      <button 
        className="theme-toggle-btn"
        onClick={toggleTheme}
        aria-label="Toggle Light/Dark Mode"
      >
        {isDarkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
      </button>
    </nav>
  );
}

export default Navbar;