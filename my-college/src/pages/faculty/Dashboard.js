import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    assignedSubjects: 0,
    classesToday: 0,
    pendingAttendance: 0,
    notices: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/faculty/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching faculty dashboard stats:', error);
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
      <h2 className="mb-4">Faculty Dashboard</h2>
      <div className="row">
        <div className="col-md-3">
          <div className="card text-white mb-3" style={{backgroundColor: '#3B82F6'}}>
            <div className="card-body">
              <h5 className="card-title">Assigned Subjects</h5>
              <p className="card-text fs-4">{stats.assignedSubjects}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white mb-3" style={{backgroundColor: '#10B981'}}>
            <div className="card-body">
              <h5 className="card-title">Classes Today</h5>
              <p className="card-text fs-4">{stats.classesToday}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white mb-3" style={{backgroundColor: '#F97316'}}>
            <div className="card-body">
              <h5 className="card-title">Pending Attendance</h5>
              <p className="card-text fs-4">{stats.pendingAttendance}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white mb-3" style={{backgroundColor: '#6B7280'}}>
            <div className="card-body">
              <h5 className="card-title">Notices</h5>
              <p className="card-text fs-4">{stats.notices}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}