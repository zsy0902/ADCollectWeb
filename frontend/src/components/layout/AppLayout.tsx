import type { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

export const AppLayout = ({ children }: { children: ReactNode }) => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/collector" className="brand">
          CollectWeb 2.0
        </Link>
        {auth.isAuthenticated && (
          <nav className="nav-links">
            <NavLink to="/collector">Collector</NavLink>
            <NavLink to="/mmse">MMSE</NavLink>
            <NavLink to="/moca">MoCA</NavLink>
            <NavLink to="/user-form">User Form</NavLink>
            {auth.user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
            <button type="button" onClick={onLogout} className="ghost-btn">
              Logout
            </button>
          </nav>
        )}
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
};
