import { useState, useEffect } from "react";
import axios from "axios";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ username: "", password: "", name: "", rollNo: "" });

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/admin/students`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Failed to fetch students.");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addStudent = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.name || !form.rollNo) {
      alert("Please fill out all fields.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${process.env.REACT_APP_API_URL}/admin/students`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Student added successfully!");
      setForm({ username: "", password: "", name: "", rollNo: "" });
      fetchStudents();
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Failed to add student.");
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${process.env.REACT_APP_API_URL}/admin/students/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Student deleted successfully!");
        fetchStudents();
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("Failed to delete student.");
      }
    }
  };

  return (
    <div>
      <h2 className="mb-4">Manage Students</h2>
      
      <div className="card p-4 mb-4">
        <h4 className="mb-3">Add New Student</h4>
        <form onSubmit={addStudent}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
            <div className="col-md-6 mb-3">
              <input
                name="rollNo"
                placeholder="Roll Number"
                value={form.rollNo}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
            <div className="col-md-6 mb-3">
              <input
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
            <div className="col-md-6 mb-3">
              <input
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Add Student</button>
        </form>
      </div>

      <div className="card p-4">
        <h4 className="mb-3">All Students</h4>
        <table className="table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Username</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.rollNo}</td>
                <td>{s.name}</td>
                <td>{s.username}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteStudent(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
