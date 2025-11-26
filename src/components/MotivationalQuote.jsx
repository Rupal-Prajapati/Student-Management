import React from 'react';

function MotivationalQuote() {
  const quote = "The only way to do great work is to love what you do.";
  const author = "Steve Jobs";

  return (
    <div className="quote-component">
      <p className="quote-text">"{quote}"</p>
      <p className="quote-author">— {author}</p>
    </div>
  );
}

export default MotivationalQuote;