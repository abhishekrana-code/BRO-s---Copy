import { useState, useEffect } from "react";
import axios from "axios";

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);
  const [form, setForm] = useState({ username: "", password: "", name: "" });

  const fetchFaculty = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/admin/faculty`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFaculty(response.data);
    } catch (error) {
      console.error("Error fetching faculty:", error);
      alert("Failed to fetch faculty.");
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addFaculty = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password || !form.name) {
      alert("Please fill out all fields.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${process.env.REACT_APP_API_URL}/admin/faculty`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Faculty added successfully!");
      setForm({ username: "", password: "", name: "" });
      fetchFaculty();
    } catch (error) {
      console.error("Error adding faculty:", error);
      alert("Failed to add faculty.");
    }
  };

  const deleteFaculty = async (id) => {
    if (window.confirm("Are you sure you want to delete this faculty member?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${process.env.REACT_APP_API_URL}/admin/faculty/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Faculty member deleted successfully!");
        fetchFaculty();
      } catch (error) {
        console.error("Error deleting faculty:", error);
        alert("Failed to delete faculty member.");
      }
    }
  };

  return (
    <div>
      <h2 className="mb-4">Manage Faculty</h2>
      
      <div className="card p-4 mb-4">
        <h4 className="mb-3">Add New Faculty</h4>
        <form onSubmit={addFaculty}>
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
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
            <div className="col-md-12 mb-3">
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
          <button type="submit" className="btn btn-primary">Add Faculty</button>
        </form>
      </div>

      <div className="card p-4">
        <h4 className="mb-3">All Faculty</h4>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Username</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map((f) => (
              <tr key={f.id}>
                <td>{f.name}</td>
                <td>{f.username}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteFaculty(f.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
