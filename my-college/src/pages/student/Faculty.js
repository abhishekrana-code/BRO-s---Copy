import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/student/faculty`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFaculty(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching faculty:', error);
        alert('Failed to fetch faculty.');
        setLoading(false);
      }
    };

    fetchFaculty();
  }, []);

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Faculty Information</h2>

      <div className="card p-4">
        <h4 className="mb-3">Our Faculty Members</h4>
        {faculty.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                </tr>
              </thead>
              <tbody>
                {faculty.map((f) => (
                  <tr key={f.id}>
                    <td>{f.name}</td>
                    <td>{f.username}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No faculty information available.</p>
        )}
      </div>
    </div>
  );
}
