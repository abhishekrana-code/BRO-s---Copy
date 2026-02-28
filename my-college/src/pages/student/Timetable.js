import { useState, useEffect } from "react";
import axios from "axios";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Timetable() {
  const [timetable, setTimetable] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/timetables`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        const groupedTimetable = response.data.reduce((acc, entry) => {
          acc[entry.day] = acc[entry.day] || [];
          acc[entry.day].push(entry);
          return acc;
        }, {});

        setTimetable(groupedTimetable);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching timetable:", error);
        alert("Failed to fetch timetable.");
        setLoading(false);
      }
    };

    fetchTimetable();
  }, []);

  if (loading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Class Timetable</h2>
      <div className="card p-4">
        <h4 className="mb-3">Schedule Overview</h4>
        {daysOfWeek.map(day => (
          <div key={day} className="mb-4">
            <h5>{day}</h5>
            {timetable[day] && timetable[day].length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Subject</th>
                      <th>Faculty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timetable[day].map((entry) => (
                      <tr key={entry.id}>
                        <td>{entry.time}</td>
                        <td>{entry.subjectCode}</td>
                        <td>{entry.facultyUsername}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="text-muted">No classes scheduled for this day.</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
