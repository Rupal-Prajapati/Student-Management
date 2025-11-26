import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite } from '../redux/favoritesSlice';
import { Link } from 'react-router-dom';

function StudentCard({ student, isListView = false }) {
  const dispatch = useDispatch();
  
  const isFavorite = useSelector((state) => 
    state.favorites.favorites.some(fav => fav.id === student.id)
  );

  const handleAddFavorite = () => {
    dispatch(addFavorite(student)); 
  };

  return (
    <div className="student-card card">
      {student.image && (
        <img src={student.image} alt={student.name} className="student-image-small" />
      )}
      
      <h3>{student.name}</h3> 
      <p>Email: {student.email}</p>
      <p>Country: {student.country}</p> 

      <div className="card-actions">
        <Link to={`/students/${student.id}`} className="button view-profile-btn">
          View Profile
        </Link>
        
        <button 
          onClick={handleAddFavorite}
          disabled={isFavorite}
          className={`button add-favorite-btn ${isFavorite ? 'disabled' : ''}`}
        >
          {isFavorite ? '⭐ Added to Favorites' : 'Add to Favorites'}
        </button>
      </div>
    </div>
  );
}

export default StudentCard;