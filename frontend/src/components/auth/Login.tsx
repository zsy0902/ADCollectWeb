import { useCallback, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { login } from "../../api/auth";
import { ApiError } from "../../api/request";
import { useAppState } from "../../hooks/useAppState";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth, setLoading } = useAppState();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError("");
      setLoading(true);
      try {
        const data = await login({ id, password, role });
        setAuth(data.token, data.user);

        const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
        navigate(from || (role === "admin" ? "/admin" : "/collector"), { replace: true });
      } catch (err) {
        const message = err instanceof ApiError ? err.message : "Login failed, please retry.";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [id, location.state, navigate, password, role, setAuth, setLoading],
  );

  return (
    <section className="auth-wrap">
      <h1 className="page-title">CollectWeb 2.0</h1>
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={onSubmit} className="auth-form">
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Account ID" required />
          <div className="password-row">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
            <button type="button" onClick={() => setShowPassword((prev) => !prev)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <div className="radio-row">
            <label>
              <input type="radio" checked={role === "admin"} onChange={() => setRole("admin")} name="role" />
              Admin
            </label>
            <label>
              <input type="radio" checked={role === "user"} onChange={() => setRole("user")} name="role" />
              User
            </label>
          </div>
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="primary-btn">
            Login
          </button>
        </form>
        <div className="auth-footer">
          <Link to="/register">No account yet? Register now</Link>
        </div>
      </div>
    </section>
  );
};

export default Login;
