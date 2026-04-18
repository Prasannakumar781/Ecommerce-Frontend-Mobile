// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user"); // check if user is logged in
  if (!user) {
    return <Navigate to="/login" />; // redirect to login if not logged in
  }
  return children;
}

export default ProtectedRoute;
