import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../Hooks/UseAuth";
import PropTypes from "prop-types";
import Loader from "./Global/Loader";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-screen bg-transparent">
        <Loader size="xl" />
      </div>
    );
  }

  // Only redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Restrict /dashboard to admin and superAdmin only
  const allowedRoles = ["superAdmin", "admin"];
  if (
    location.pathname.startsWith("/dashboard") &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/" replace />;
  }

  // Render children if authenticated
  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProtectedRoute;
