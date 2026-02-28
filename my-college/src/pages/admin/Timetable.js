import { useState, useEffect } from "react";
import axios from "axios";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Timetable() {
  const [timetable, setTimetable] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [faculties, setFaculties] = useState([]);

  // Form state
  const [day, setDay] = useState(daysOfWeek[0]);
  const [time, setTime] = useState("");
  const [subject, setSubject] = useState("");
  const [faculty, setFaculty] = useState("");

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const [ttRes, subRes, facRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}/timetables`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${process.env.REACT_APP_API_URL}/subjects`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${process.env.REACT_APP_API_URL}/admin/faculty`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      
      const groupedTimetable = ttRes.data.reduce((acc, entry) => {
        acc[entry.day] = acc[entry.day] || [];
        acc[entry.day].push(entry);
        return acc;
      }, {});

      setTimetable(groupedTimetable);
      setSubjects(subRes.data);
      setFaculties(facRes.data);

      if (subRes.data.length > 0) setSubject(subRes.data[0].code);
      if (facRes.data.length > 0) setFaculty(facRes.data[0].username);

    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Failed to fetch necessary data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!day || !time || !subject || !faculty) {
      alert("Please fill out all fields.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.REACT_APP_API_URL}/timetables`,
        { day, time, subjectCode: subject, facultyUsername: faculty },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Timetable entry added!");
      setTime("");
      fetchData();
    } catch (error) {
      console.error("Error adding timetable entry:", error);
      alert(error.response?.data?.message || "Failed to add entry.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${process.env.REACT_APP_API_URL}/timetables/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Entry deleted successfully!");
        fetchData();
      } catch (error) {
        console.error("Error deleting entry:", error);
        alert("Failed to delete entry.");
      }
    }
  };

  return (
    <div>
      <h2 className="mb-4">Update Timetable</h2>

      <div className="card p-4 mb-4">
        <h4 className="mb-3">Add New Entry</h4>
        <form onSubmit={handleAdd}>
          <div className="row">
            <div className="col-md-3 mb-3">
              <select value={day} onChange={(e) => setDay(e.target.value)} className="form-select">
                {daysOfWeek.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <input
                type="text"
                placeholder="Time (e.g., 09:00 - 11:00)"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="col-md-3 mb-3">
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="form-select">
                {subjects.map(s => <option key={s.id} value={s.code}>{s.name}</option>)}
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <select value={faculty} onChange={(e) => setFaculty(e.target.value)} className="form-select">
                {faculties.map(f => <option key={f.id} value={f.username}>{f.name}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Add Entry</button>
        </form>
      </div>

      <div className="card p-4">
        <h4 className="mb-3">Full Timetable</h4>
        {daysOfWeek.map(d => (
          <div key={d} className="mb-4">
            <h5>{d}</h5>
            {timetable[d] && timetable[d].length > 0 ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Subject</th>
                    <th>Faculty</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {timetable[d].map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.time}</td>
                      <td>{entry.subjectCode}</td>
                      <td>{entry.facultyUsername}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(entry.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <p>No classes scheduled.</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
