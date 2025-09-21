import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import RegisterPage from "./pages/RegisterPage";

import TraineeDashboard from "./pages/TraineeDashboard";
import TraineeProfile from "./pages/TraineeProfile";
import TraineeCourses from "./pages/TraineeCourses";
import TraineeSports from "./pages/TraineeSports";

import TrainerDashboard from "./pages/TrainerDashboard";
import TrainerTrainees from "./pages/TrainerTrainees";
import TrainerProfile from "./pages/TrainerProfile";

import AdminDashboard from "./pages/AdminDashboard"; // ✅ صفحة الأدمن

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Login & Register */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Trainee */}
      <Route path="/trainee" element={<TraineeDashboard />} />
      <Route path="/trainee/profile" element={<TraineeProfile />} />
      <Route path="/trainee/courses" element={<TraineeCourses />} />
      <Route path="/trainee/sports" element={<TraineeSports />} />

      {/* Trainer */}
      <Route path="/trainer" element={<TrainerDashboard />} />
      <Route path="/trainer/trainees" element={<TrainerTrainees />} />
      <Route path="/trainer/profile" element={<TrainerProfile />} />

      {/* Admin */}
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
