import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./custom.css";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import FacultyLayout from "./layouts/FacultyLayout";
import StudentLayout from "./layouts/StudentLayout";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminStudents from "./pages/admin/students";
import AdminFaculty from "./pages/admin/Faculty";
import AdminSubjects from "./pages/admin/Subjects";
import AdminTimetable from "./pages/admin/Timetable";
import AdminNotices from "./pages/admin/Notices";
import AddAdmin from "./pages/admin/AddAdmin";

// Faculty pages
import FacultyDashboard from "./pages/faculty/Dashboard";
import FacultyAttendance from "./pages/faculty/Attendance";
import FacultySubjects from "./pages/faculty/Subjects";
import FacultyTimetable from "./pages/faculty/Timetable";
import FacultyNotices from "./pages/faculty/Notices";

// Student pages
import StudentDashboard from "./pages/student/Dashboard";
import StudentProfile from "./pages/student/Profile";
import StudentSubjects from "./pages/student/Subjects";
import StudentTimetable from "./pages/student/Timetable";
import StudentResults from "./pages/student/Results";
import StudentFaculty from "./pages/student/Faculty";
import StudentNotices from "./pages/student/Notices";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Admin pages */}
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/students" element={<ProtectedRoute role="admin"><AdminLayout><AdminStudents /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/faculty" element={<ProtectedRoute role="admin"><AdminLayout><AdminFaculty /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/subjects" element={<ProtectedRoute role="admin"><AdminLayout><AdminSubjects /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/timetable" element={<ProtectedRoute role="admin"><AdminLayout><AdminTimetable /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/notices" element={<ProtectedRoute role="admin"><AdminLayout><AdminNotices /></AdminLayout></ProtectedRoute>} />
        <Route path="/admin/add-admin" element={<ProtectedRoute role="admin"><AdminLayout><AddAdmin /></AdminLayout></ProtectedRoute>} />

        {/* Faculty pages */}
        <Route path="/faculty/dashboard" element={<ProtectedRoute role="faculty"><FacultyLayout><FacultyDashboard /></FacultyLayout></ProtectedRoute>} />
        <Route path="/faculty/attendance" element={<ProtectedRoute role="faculty"><FacultyLayout><FacultyAttendance /></FacultyLayout></ProtectedRoute>} />
        <Route path="/faculty/subjects" element={<ProtectedRoute role="faculty"><FacultyLayout><FacultySubjects /></FacultyLayout></ProtectedRoute>} />
        <Route path="/faculty/timetable" element={<ProtectedRoute role="faculty"><FacultyLayout><FacultyTimetable /></FacultyLayout></ProtectedRoute>} />
        <Route path="/faculty/notices" element={<ProtectedRoute role="faculty"><FacultyLayout><FacultyNotices /></FacultyLayout></ProtectedRoute>} />

        {/* Student pages */}
        <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentLayout><StudentDashboard /></StudentLayout></ProtectedRoute>} />
        <Route path="/student/profile" element={<ProtectedRoute role="student"><StudentLayout><StudentProfile /></StudentLayout></ProtectedRoute>} />
        <Route path="/student/subjects" element={<ProtectedRoute role="student"><StudentLayout><StudentSubjects /></StudentLayout></ProtectedRoute>} />
        <Route path="/student/timetable" element={<ProtectedRoute role="student"><StudentLayout><StudentTimetable /></StudentLayout></ProtectedRoute>} />
        <Route path="/student/results" element={<ProtectedRoute role="student"><StudentLayout><StudentResults /></StudentLayout></ProtectedRoute>} />
        <Route path="/student/faculty" element={<ProtectedRoute role="student"><StudentLayout><StudentFaculty /></StudentLayout></ProtectedRoute>} />
        <Route path="/student/notices" element={<ProtectedRoute role="student"><StudentLayout><StudentNotices /></StudentLayout></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
