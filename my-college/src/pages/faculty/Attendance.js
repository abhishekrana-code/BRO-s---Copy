import { useState, useEffect } from "react";
import axios from "axios";

export default function Attendance() {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({}); // { [studentId]: 'present' | 'absent' }
  
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));

  // Fetch initial data for dropdowns
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const [subRes, stuRes] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_URL}/subjects`, { headers: { Authorization: `Bearer ${token}` } }),
          axios.get(`${process.env.REACT_APP_API_URL}/admin/students`, { headers: { Authorization: `Bearer ${token}` } })
        ]);
        setSubjects(subRes.data);
        setStudents(stuRes.data);
        if (subRes.data.length > 0) {
          setSelectedSubject(subRes.data[0].name);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        alert("Failed to fetch subjects or students.");
      }
    };
    fetchData();
  }, []);
  
  const handleAttendanceChange = (studentId, status) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSubmitAttendance = async () => {
    const records = Object.keys(attendance).map(studentId => ({
      studentId: parseInt(studentId, 10),
      status: attendance[studentId],
    }));

    if (records.length === 0) {
      alert("Please mark attendance for at least one student.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(`${process.env.REACT_APP_API_URL}/attendance`, 
        { records, subject: selectedSubject, date: selectedDate }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Attendance submitted successfully!");
    } catch (error) {
      console.error("Error submitting attendance:", error);
      alert("Failed to submit attendance.");
    }
  };

  return (
    <div>
      <h2 className="mb-4">Attendance Management</h2>

      <div className="card p-4 mb-4">
        <h4 className="mb-3">Mark Attendance</h4>
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Subject</label>
            <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} className="form-select">
              {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Date</label>
            <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="form-control" />
          </div>
        </div>
        
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td>{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>
                    <div className="form-check form-check-inline">
                      <input 
                        className="form-check-input"
                        type="radio" 
                        name={`attendance-${student.id}`} 
                        id={`present-${student.id}`}
                        value="present"
                        checked={attendance[student.id] === 'present'}
                        onChange={() => handleAttendanceChange(student.id, 'present')}
                      />
                      <label className="form-check-label" htmlFor={`present-${student.id}`}>Present</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input 
                        className="form-check-input"
                        type="radio" 
                        name={`attendance-${student.id}`}
                        id={`absent-${student.id}`}
                        value="absent"
                        checked={attendance[student.id] === 'absent'}
                        onChange={() => handleAttendanceChange(student.id, 'absent')}
                      />
                      <label className="form-check-label" htmlFor={`absent-${student.id}`}>Absent</label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <button onClick={handleSubmitAttendance} className="btn btn-primary mt-3">Submit Attendance</button>
      </div>
    </div>
  );
}
