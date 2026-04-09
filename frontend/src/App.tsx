import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { getMe } from "./api/auth";
import PageLoader from "./components/common/PageLoader";
import { AppLayout } from "./components/layout/AppLayout";
import { ApiError } from "./api/request";
import { useAppState } from "./hooks/useAppState";

const App = () => {
  const navigate = useNavigate();
  const { state, logout, setAuth, setLoading } = useAppState();

  useEffect(() => {
    const onUnauthorized = () => {
      logout();
      navigate("/login", { replace: true });
    };

    window.addEventListener("collectweb:unauthorized", onUnauthorized);
    return () => {
      window.removeEventListener("collectweb:unauthorized", onUnauthorized);
    };
  }, [logout, navigate]);

  useEffect(() => {
    if (!state.auth.token) return;

    let cancelled = false;
    const validateToken = async () => {
      setLoading(true);
      try {
        const user = await getMe();
        if (!cancelled) {
          setAuth(state.auth.token, user);
        }
      } catch (error) {
        if (!cancelled) {
          if (error instanceof ApiError && error.status === 401) {
            logout();
            navigate("/login", { replace: true });
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void validateToken();
    return () => {
      cancelled = true;
    };
  }, [logout, navigate, setAuth, setLoading, state.auth.token]);

  return (
    <AppLayout>
      {state.loading && <PageLoader text="Loading..." />}
      <Outlet />
    </AppLayout>
  );
};

export default App;
