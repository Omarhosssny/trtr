// src\pages\TraineeDashboard.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function TraineeDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      navigate("/"); // لو مفيش يوزر → يرجع للـ Login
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
      <nav className="shadow navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/trainee">
            🏋 Online Training
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#traineeNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="traineeNavbar">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/trainee">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/trainee/sports">
                  My Sports
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/trainee/profile">
                  Profile
                </Link>
              </li>
              <li className="nav-item">
                <button
                  onClick={handleLogout}
                  className="btn btn-light btn-sm ms-2"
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
        <h2 className="mb-4 text-primary">Trainee Home</h2>

        {user && (
          <div className="shadow-sm alert alert-info">
            Welcome, <strong>{user.name}</strong> 👋 <br />
            Your email: {user.email}
          </div>
        )}

        {/* Cards */}
        <div className="row">
          <div className="mb-3 col-md-6">
            <div className="border-0 shadow card">
              <div className="card-body">
                <h5 className="card-title">My Profile</h5>
                <p className="card-text">
                  View and edit your personal information.
                </p>
                <Link to="/trainee/profile" className="btn btn-primary">
                  Go to Profile
                </Link>
              </div>
            </div>
          </div>

          <div className="mb-3 col-md-6">
            <div className="border-0 shadow card">
              <div className="card-body">
                <h5 className="card-title">My Sports</h5>
                <p className="card-text">
                  Check your subscribed sports and coaches.
                </p>
                <Link to="/trainee/sports" className="btn btn-success">
                  View Sports
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
