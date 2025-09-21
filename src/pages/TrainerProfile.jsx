import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function TrainerProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Trainer Profile</h2>

      {user ? (
        <div className="p-3 shadow card">
          <h5>Name: {user.name}</h5>
          <p>Email: {user.email}</p>
          <p>Role: Trainer</p>
        </div>
      ) : (
        <div className="alert alert-warning">No profile data found.</div>
      )}

      <Link to="/trainer" className="mt-3 btn btn-dark">
        ⬅ Back to Dashboard
      </Link>
    </div>
  );
}
