import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Students from './pages/Students';
import StudentDetails from './pages/StudentDetails';
import Favorites from './pages/Favorites';
import About from './pages/About';

const applyThemeClass = (isDark) => {
  const root = document.getElementById('root');
  if (root) {
    if (isDark) {
      root.classList.remove('light-mode');
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
      root.classList.add('light-mode');
    }
  }
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    const newThemeState = !isDarkMode;
    setIsDarkMode(newThemeState);
    applyThemeClass(newThemeState); 
  };

  React.useEffect(() => {
    applyThemeClass(isDarkMode);
  }, [isDarkMode]);

  return (
    <div className="app-container">
      <Navbar 
        logoText="Student Management Dashboard" 
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />
      
      <main className="content-area">
        <Routes>
          <Route path="/" element={<Home isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/:id" element={<StudentDetails />} /> 
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
