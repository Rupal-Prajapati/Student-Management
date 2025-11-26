import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFavorite, clearFavorites } from '../redux/favoritesSlice';

function Favorites() {
  const favorites = useSelector((state) => state.favorites.favorites);
  const dispatch = useDispatch();

  const handleRemoveFavorite = (studentId) => {
    dispatch(removeFavorite(studentId));
  };

  const handleClearAll = () => {
    dispatch(clearFavorites());
  };

  return (
    <div className="page favorites-page">
      <h2>⭐ Favorite Students ({favorites.length})</h2>

      {favorites.length === 0 ? (
        <div className="no-favorites-message">
          <p>You haven't added any students to your favorites yet. Go to the Students page to add some!</p>
        </div>
      ) : (
        <>
          <button 
            onClick={handleClearAll} 
            className="button clear-all-btn danger"
          >
            Clear All Favorites
          </button>
          
          <div className="favorites-list students-grid">
            {favorites.map((student) => (
              <div key={student.id} className="student-card favorite-item card">
                {student.image && (
                  <img src={student.image} alt={student.name} className="student-image-small" />
                )}
                
                <h3>{student.name}</h3>
                <p>Email: {student.email}</p>
                <p>Country: {student.country}</p>
                
                <button 
                  onClick={() => handleRemoveFavorite(student.id)}
                  className="button remove-favorite-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Favorites;