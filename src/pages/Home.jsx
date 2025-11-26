import React from 'react';
import Welcome from '../components/Welcome';
import MotivationalQuote from '../components/MotivationalQuote';

function Home({ isDarkMode, toggleTheme }) {
  const themeText = isDarkMode ? 'Dark Mode is ON 🌙' : 'Light Mode is ON 🌞';

  return (
    <div className="home-page page">
      <h2>Dashboard Overview</h2>
      
      <Welcome 
        title="Welcome to the Student Management Dashboard"
        subtitle="Your central hub for tracking, viewing, and managing student profiles and favorites."
      />

      <div className="home-sections">
        
        <div className="theme-switcher-section card">
          <h3>Theme Switcher Status</h3>
          <p>Current Theme: <strong>{themeText}</strong></p>
          <button onClick={toggleTheme} className="theme-switch-btn">
            Toggle Theme to {isDarkMode ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="quote-section card">
          <h3>A Little Motivation</h3>
          <MotivationalQuote />
        </div>
      </div>
      
    </div>
  );
}

export default Home;