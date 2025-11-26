import React from 'react';

function About() {
  return (
    <div className="page about-page">
      <h2>About the Student Management Dashboard</h2>
      <p className="project-description">
        This project is a modern Student Management Dashboard developed as an internship assignment by Cepialabs.
        It demonstrates proficiency in key React development concepts and technologies, including:
      </p>
      
      <ul className="tech-list">
        <li>React Components & JSX: Building reusable UI elements.</li>
        <li>React Router: Setting up dynamic routes for pages like /students/:id.</li>
        <li>Redux Toolkit: Implementing global state management for storing Favorite Students.</li>
        <li>API Fetching (useEffect): Retrieving external data and handling loading/error states.</li>
        <li>State Management: Utilizing `useState` for UI elements, like the Theme Switcher (Light / Dark mode).</li>
        <li>Conditional Rendering: Displaying different views based on state (e.g., No Students Found, Theme classes).</li>
      </ul>

      <p className="contact-info">
        This project was submitted as part of the intern deliverables to dipanshi.tiwari@cepialabs.in and smrutisaurav.ojha@cepialabs.in.
      </p>
    </div>
  );
}

export default About;