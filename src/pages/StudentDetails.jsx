import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/favoritesSlice';
import axios from 'axios';

function StudentDetails() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isFavorite = useSelector((state) => 
    state.favorites.favorites.some(fav => fav.id === id)
  );

  const API_URL = 'https://randomuser.me/api/?results=15&seed=pialabs'; 

  useEffect(() => {
    const fetchStudentDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(API_URL);
        
        const processedStudents = response.data.results.map((user, index) => ({
          id: user.login.uuid || `${user.email}-${index}`,
          name: `${user.name.first} ${user.name.last}`,
          email: user.email,
          country: user.location.country,
          image: user.picture.large,
          age: user.dob.age, 
          city: user.location.city, 
        }));

        const foundStudent = processedStudents.find(s => s.id === id);

        if (foundStudent) {
          setStudent(foundStudent);
        } else {
          setError('Student not found.');
        }

      } catch (err) {
        console.error("Failed to fetch student details:", err);
        setError('Error loading student data.');
      } finally {
        setLoading(false);
      }
    };

    fetchStudentDetails();
  }, [id]); 

  const handleFavoriteToggle = () => {
    if (student) {
      if (isFavorite) {
        dispatch(removeFavorite(student.id));
      } else {
        dispatch(addFavorite(student));
      }
    }
  };

  const handleGoBack = () => {
    navigate('/students'); 
  };

  if (loading) {
    return <div className="page details-page"><h2>Loading Student Details...</h2></div>;
  }

  if (error || !student) {
    return (
      <div className="page details-page error-message">
        <h2>{error || "No Student Found"}</h2>
        <button onClick={handleGoBack} className="button back-btn">
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="page student-details-page">
      <button onClick={handleGoBack} className="button back-btn">
        ← Back to Students
      </button>

      <div className="details-container card">
        <img src={student.image} alt={student.name} className="student-image-large" />
        
        <h1>{student.name}</h1>
        
        <div className="info-section">
          <p>📧 Email: {student.email}</p>
          <p>🌍 Country: {student.country}</p>
          <p>🏠 City: {student.city}</p>
          <p>🎂 Age: {student.age}</p>
        </div>

        <button 
          onClick={handleFavoriteToggle}
          className={`button favorite-toggle-btn ${isFavorite ? 'remove' : 'add'}`}
        >
          {isFavorite ? 'Remove from Favorites' : '⭐ Add to Favorites'}
        </button>
      </div>
    </div>
  );
}

export default StudentDetails;