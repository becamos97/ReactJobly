import { useContext } from "react";
import { Navigate } from "react-router-dom";
import UserContext from "./UserContext";

/** Protects children behind an auth check */
export default function ProtectedRoute({ children }) {
  const { currentUser } = useContext(UserContext);
  if (!currentUser) return <Navigate to="/login" replace />;
  return children;
}