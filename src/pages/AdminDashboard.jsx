// src/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      navigate("/"); // يرجع للـ Login لو مفيش يوزر
    } else {
      setUser(savedUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="shadow navbar navbar-expand-lg navbar-dark bg-danger">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/admin">
            ⚙ Admin Panel
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#adminNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="adminNavbar">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/admin">
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <button
                  onClick={handleLogout}
                  className="btn btn-outline-light btn-sm ms-2"
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="container py-5">
        <h2 className="mb-4 text-danger">Admin Dashboard</h2>

        {user && (
          <div className="shadow-sm alert alert-danger">
            Welcome back, <strong>{user.name}</strong> 👋 <br />
            Your email: {user.email}
          </div>
        )}

        <div className="row">
          <div className="mb-3 col-md-4">
            <div className="border-0 shadow card">
              <div className="card-body text-center">
                <h5 className="card-title">Manage Trainers</h5>
                <p className="card-text">Add, edit, or remove trainers.</p>
                <button className="btn btn-primary">Go</button>
              </div>
            </div>
          </div>

          <div className="mb-3 col-md-4">
            <div className="border-0 shadow card">
              <div className="card-body text-center">
                <h5 className="card-title">Manage Trainees</h5>
                <p className="card-text">Control trainee accounts and details.</p>
                <button className="btn btn-success">Go</button>
              </div>
            </div>
          </div>

          <div className="mb-3 col-md-4">
            <div className="border-0 shadow card">
              <div className="card-body text-center">
                <h5 className="card-title">View Reports</h5>
                <p className="card-text">Check system statistics and logs.</p>
                <button className="btn btn-warning">Go</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
