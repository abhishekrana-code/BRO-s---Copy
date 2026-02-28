import { useState, useEffect } from "react";
import axios from "axios";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");

  const fetchSubjects = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/subjects`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSubjects(response.data);
    } catch (error) {
      console.error("Error fetching subjects:", error);
      alert("Failed to fetch subjects.");
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name || !code) {
      alert("Please enter a subject name and code.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.REACT_APP_API_URL}/subjects`,
        { name, code },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Subject added successfully!");
      setName("");
      setCode("");
      fetchSubjects(); // Refresh the list
    } catch (error) {
      console.error("Error adding subject:", error);
      alert("Failed to add subject. The subject code might already exist.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${process.env.REACT_APP_API_URL}/subjects/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Subject deleted successfully!");
        fetchSubjects(); // Refresh the list
      } catch (error) {
        console.error("Error deleting subject:", error);
        alert("Failed to delete subject.");
      }
    }
  };

  return (
    <div>
      <h2 className="mb-4">Manage Subjects</h2>
      
      <div className="card p-4 mb-4">
        <h4 className="mb-3">Add New Subject</h4>
        <form onSubmit={handleAdd}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <input
                type="text"
                placeholder="Subject Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="col-md-6 mb-3">
              <input
                type="text"
                placeholder="Subject Code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="form-control"
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Add Subject</button>
        </form>
      </div>

      <div className="card p-4">
        <h4 className="mb-3">Existing Subjects</h4>
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject) => (
              <tr key={subject.id}>
                <td>{subject.code}</td>
                <td>{subject.name}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(subject.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
