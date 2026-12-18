import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

// <ProtectedRoute>                -> any logged-in user
// <ProtectedRoute adminOnly>      -> admins only
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="container mt-5 pt-5">
        <div className="alert alert-danger text-center mt-4" role="alert">
          <h5 className="mb-1">Access denied</h5>
          <p className="mb-0">You need an admin account to open this page.</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;