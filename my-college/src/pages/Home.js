import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container-fluid p-0">
      <div className="home-hero text-center text-white py-5 d-flex flex-column justify-content-center align-items-center">
        <h1 className="display-4 fw-bold mb-3">Bro's College of Science & Technology</h1>
        <p className="lead mb-4 col-md-8">
          Welcome to the official College Management and Scheduling System.
          Manage students, faculty, timetables, subjects and notices efficiently.
        </p>
        <Link to="/login" className="btn btn-primary btn-lg">Get Started</Link>
      </div>

      <div className="container py-5">
        <h2 className="text-center text-white mb-5">Key Features</h2>
        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 text-center">
              <h3 className="card-title text-white mb-3">Student Management</h3>
              <p className="card-text text-white-50">View profiles, subjects, results, timetable and notices.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 text-center">
              <h3 className="card-title text-white mb-3">Faculty Management</h3>
              <p className="card-text text-white-50">Update attendance, timetable, subjects and post notices.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 text-center">
              <h3 className="card-title text-white mb-3">Admin Dashboard</h3>
              <p className="card-text text-white-50">Control everything: students, faculty, subjects, timetables and notices.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 p-3 text-center">
              <h3 className="card-title text-white mb-3">Notifications & Alerts</h3>
              <p className="card-text text-white-50">Receive all official announcements and academic notifications.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
