import React, { useState, useEffect } from 'react';
import StudentCard from '../components/StudentCard';
import axios from 'axios'; 

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);  

  const API_URL = 'https://randomuser.me/api/?results=15&seed=pialabs'; 

  useEffect(() => {
    const fetchStudents = async () => {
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
        
        setStudents(processedStudents);
      } catch (err) {
        console.error("Failed to fetch students:", err);
        setError('Failed to load student data. Please check the API connection.'); 
      } finally {
        setLoading(false); 
      }
    };

    fetchStudents();
  }, []); 

  if (loading) {
    return <div className="page students-page"><h2>Loading Students...</h2><p>Please wait while we fetch the data.</p></div>; 
  }

  if (error) {
    return <div className="page students-page error-message"><h2>Error!</h2><p>{error}</p></div>; 
  }

  if (students.length === 0) {
    return <div className="page students-page"><h2>No Students Found</h2><p>The API returned no data.</p></div>; 
  }

  return (
    <div className="page students-page">
      <h2>All Students ({students.length})</h2>
      <div className="students-grid">
        {students.map((student) => (
          <StudentCard 
            key={student.id} 
            student={student} 
            isListView={true}
          />
        ))}
      </div>
    </div>
  );
}

export default Students;