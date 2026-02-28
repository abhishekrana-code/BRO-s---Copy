import { useNavigate } from "react-router-dom";

export default function Header({ role = "User" }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="header d-flex justify-content-between align-items-center">
      <h4 className="text-white mb-0">{role.toUpperCase()} PORTAL</h4>
      <div className="d-flex align-items-center">
        <span className="text-white me-3">
          Welcome, {role.charAt(0).toUpperCase() + role.slice(1)}
        </span>
        <button onClick={handleLogout} className="btn btn-outline-danger">
          Logout
        </button>
      </div>
    </div>
  );
}
