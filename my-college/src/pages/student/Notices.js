import { useState, useEffect } from "react";
import axios from "axios";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/notices`);
        const studentNotices = response.data.filter(
          (notice) => notice.role === "student" || notice.role === "all"
        );
        setNotices(studentNotices);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching notices:", error);
        alert("Failed to fetch notices.");
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  if (loading) {
    return <div className="text-center">Loading notices...</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Student Notices</h2>

      <div className="card p-4">
        <h4 className="mb-3">Recent Notices</h4>
        {notices.length > 0 ? (
          <ul className="list-group">
            {notices.map((notice) => (
              <li key={notice.id} className="list-group-item" style={{backgroundColor: '#374151', color: 'white'}}>
                <h5>{notice.title}</h5>
                <p>{notice.description}</p>
                <small className="text-muted">
                  Posted on: {new Date(notice.createdAt).toLocaleString()}
                </small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">No notices available for students.</p>
        )}
      </div>
    </div>
  );
}
