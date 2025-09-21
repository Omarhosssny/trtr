// src\pages\TrainerDashboard.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function TrainerDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // عند أول تحميل للصفحة → نجيب بيانات المستخدم من localStorage
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      navigate("/"); // لو مفيش يوزر → يرجع للـ Login
    } else {
      setUser(savedUser);
    }
  }, [navigate]);

  // دالة تسجيل الخروج
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/"); // يرجع لصفحة اللوجين
  };

  return (
    <>
      {/* Navbar */}
      <nav className="shadow navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/trainer">
            🏋 Online Training
          </Link>

          {/* زرار الموبايل */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#trainerNavbar"
            aria-controls="trainerNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* القائمة */}
          <div className="collapse navbar-collapse" id="trainerNavbar">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/trainer">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/trainer/trainees">
                  My Trainees
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/trainer/profile">
                  Profile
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
        <h2 className="mb-4">Trainer Home</h2>

        {user && (
          <div className="shadow-sm alert alert-success">
            Hello Coach, <strong>{user.name}</strong> ⚡ <br />
            Your email: {user.email}
          </div>
        )}

        {/* مثال المتدربين */}
        <div className="p-3 border-0 shadow card">
          <h4>Your Trainees</h4>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">Omar Hosny (Football)</li>
            <li className="list-group-item">Ali Mahmoud (Swimming)</li>
            <li className="list-group-item">Mona Ahmed (Tennis)</li>
          </ul>
        </div>
      </div>
    </>
  );
}
