import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../home/Home.jsx";
import CompanyList from "../companies/CompanyList.jsx";
import CompanyDetail from "../companies/CompanyDetail.jsx";
import JobList from "../jobs/JobList.jsx";
import LoginForm from "../auth/LoginForm.jsx";
import SignupForm from "../auth/SignupForm.jsx";
import ProfileForm from "../profile/ProfileForm.jsx";
import ProtectedRoute from "../auth/ProtectedRoute.jsx";

export default function AppRoutes({ login, signup, saveProfile }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/companies" element={
        <ProtectedRoute><CompanyList /></ProtectedRoute>
      } />
      <Route path="/companies/:handle" element={
        <ProtectedRoute><CompanyDetail /></ProtectedRoute>
      } />
      <Route path="/jobs" element={
        <ProtectedRoute><JobList /></ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute><ProfileForm saveProfile={saveProfile} /></ProtectedRoute>
      } />

      <Route path="/login" element={<LoginForm login={login} />} />
      <Route path="/signup" element={<SignupForm signup={signup} />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}