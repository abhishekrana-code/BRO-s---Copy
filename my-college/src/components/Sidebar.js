import { NavLink } from "react-router-dom";

export default function Sidebar({ role }) {
  let links = [];

  if (role === "admin") {
    links = [
      { name: "Dashboard", path: "/admin/dashboard" },
      { name: "Students", path: "/admin/students" },
      { name: "Faculty", path: "/admin/faculty" },
      { name: "Subjects", path: "/admin/subjects" },
      { name: "Timetable", path: "/admin/timetable" },
      { name: "Notices", path: "/admin/notices" },
      { name: "Add Admin", path: "/admin/add-admin" },
    ];
  } else if (role === "faculty") {
    links = [
      { name: "Dashboard", path: "/faculty/dashboard" },
      { name: "Attendance", path: "/faculty/attendance" },
      { name: "Subjects", path: "/faculty/subjects" },
      { name: "Timetable", path: "/faculty/timetable" },
      { name: "Notices", path: "/faculty/notices" },
    ];
  } else {
    links = [
      { name: "Dashboard", path: "/student/dashboard" },
      { name: "Profile", path: "/student/profile" },
      { name: "Subjects", path: "/student/subjects" },
      { name: "Timetable", path: "/student/timetable" },
      { name: "Results", path: "/student/results" },
      { name: "Faculty", path: "/student/faculty" },
      { name: "Notices", path: "/student/notices" },
    ];
  }

  return (
    <div className="sidebar">
      <div className="logo">Bro's College</div>
      <ul className="nav flex-column">
        {links.map((link, i) => (
          <li className="nav-item" key={i}>
            <NavLink className="nav-link" to={link.path}>
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

