import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    faculty: 0,
    subjects: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/admin/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card text-white mb-3" style={{backgroundColor: '#3B82F6'}}>
            <div className="card-body">
              <h5 className="card-title">Total Students</h5>
              <p className="card-text fs-4">{stats.students}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white mb-3" style={{backgroundColor: '#10B981'}}>
            <div className="card-body">
              <h5 className="card-title">Total Faculty</h5>
              <p className="card-text fs-4">{stats.faculty}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-white mb-3" style={{backgroundColor: '#F97316'}}>
            <div className="card-body">
              <h5 className="card-title">Active Subjects</h5>
              <p className="card-text fs-4">{stats.subjects}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}