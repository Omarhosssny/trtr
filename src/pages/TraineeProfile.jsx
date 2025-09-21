import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function TraineeProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-primary">Trainee Profile</h2>

      {user ? (
        <div className="p-4 border-0 shadow-lg card">
          <h5 className="mb-3"><i className="bi bi-person-circle"></i> {user.name}</h5>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> Trainee</p>
          <Link to="/trainee" className="mt-3 btn btn-dark">⬅ Back</Link>
        </div>
      ) : (
        <div className="alert alert-warning">No profile data found.</div>
      )}
    </div>
  );
}
