import { useState } from 'react';
import axios from 'axios';

export default function AddAdmin() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    name: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${process.env.REACT_APP_API_URL}/admin/admins`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Admin created successfully!');
      setForm({ username: '', password: '', name: '' });
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error creating admin. Please try again.';
      setMessage(errorMessage);
      console.error('Error creating admin:', error);
    }
  };

  return (
    <div>
      <h2 className="mb-4">Add New Admin</h2>
      <div className="card p-4">
        <h4 className="mb-3">Admin Details</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">Create Admin</button>
          {message && <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mt-3`}>{message}</div>}
        </form>
      </div>
    </div>
  );
}
