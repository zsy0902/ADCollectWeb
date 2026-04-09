import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import type { UserRole } from "../../types";

interface RequireAuthProps {
  children: JSX.Element;
  role?: UserRole;
}

const RequireAuth = ({ children, role }: RequireAuthProps) => {
  const location = useLocation();
  const { auth } = useAuth();

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (role && auth.user?.role !== role) {
    return <Navigate to="/collector" replace />;
  }

  return children;
};

export default RequireAuth;

