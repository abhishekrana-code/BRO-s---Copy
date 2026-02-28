import { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

export default function Profile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setLoading(false);
          return;
        }

        const decoded = jwtDecode(token);
        const studentId = decoded.id; // Assuming student ID is in token

        const response = await axios.get(`${process.env.REACT_APP_API_URL}/student/profile/${studentId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStudent(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching student profile:', error);
        alert('Failed to fetch student profile.');
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  if (!student) {
    return <div className="text-center">Student profile not found.</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Student Profile</h2>
      <div className="card p-4">
        <h4 className="mb-3">Personal Information</h4>
        <div className="row mb-2">
          <div className="col-md-4 text-muted">Name:</div>
          <div className="col-md-8"><strong>{student.name}</strong></div>
        </div>
        <div className="row mb-2">
          <div className="col-md-4 text-muted">Roll No:</div>
          <div className="col-md-8"><strong>{student.rollNo}</strong></div>
        </div>
        <div className="row mb-2">
          <div className="col-md-4 text-muted">Username:</div>
          <div className="col-md-8"><strong>{student.username}</strong></div>
        </div>
        {/* Add more fields as needed based on your Student model */}
      </div>
    </div>
  );
}
