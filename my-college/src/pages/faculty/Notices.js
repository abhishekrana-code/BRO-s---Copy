import { useState, useEffect } from "react";
import axios from "axios";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [role, setRole] = useState("all");

  const fetchNotices = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/notices`);
      setNotices(response.data.filter(notice => notice.role === "faculty" || notice.role === "all"));
    } catch (error) {
      console.error("Error fetching notices:", error);
      alert("Failed to fetch notices.");
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!title || !description) {
      alert("Please enter a title and description.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${process.env.REACT_APP_API_URL}/notices`,
        { title, description, role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Notice posted successfully!");
      setTitle("");
      setDescription("");
      setRole("all");
      fetchNotices(); // Refresh the list
    } catch (error) {
      console.error("Error posting notice:", error);
      alert("Failed to post notice.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this notice?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${process.env.REACT_APP_API_URL}/notices/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Notice deleted successfully!");
        fetchNotices(); // Refresh the list
      } catch (error) {
        console.error("Error deleting notice:", error);
        alert("Failed to delete notice.");
      }
    }
  };

  return (
    <div>
      <h2 className="mb-4">Faculty Notices</h2>
      
      <div className="card p-4 mb-4">
        <h4 className="mb-3">Publish New Notice</h4>
        <form onSubmit={handlePublish}>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Notice Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-control"
            />
          </div>
          <div className="mb-3">
            <textarea
              placeholder="Notice Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="form-control"
            ></textarea>
          </div>
          <div className="mb-3">
            <select value={role} onChange={(e) => setRole(e.target.value)} className="form-select">
              <option value="all">For All</option>
              <option value="faculty">For Faculty</option>
              <option value="student">For Student</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Post Notice</button>
        </form>
      </div>

      <div className="card p-4">
        <h4 className="mb-3">Existing Notices</h4>
        <ul className="list-group">
          {notices.map((notice) => (
            <li key={notice.id} className="list-group-item d-flex justify-content-between align-items-center" style={{backgroundColor: '#374151', color: 'white'}}>
              <div>
                <h5>{notice.title}</h5>
                <p>{notice.description}</p>
                <small>
                  For: {notice.role} | Created:{" "}
                  {new Date(notice.createdAt).toLocaleString()}
                </small>
              </div>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(notice.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
