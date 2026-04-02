// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  if (!token) {
    // Redirect to login page, but save the location they tried to access
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;