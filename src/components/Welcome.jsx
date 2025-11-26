import React from 'react';

function Welcome({ title, subtitle }) {
  return (
    <div className="welcome-component">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <hr />
    </div>
  );
}

export default Welcome;