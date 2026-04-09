import { useCallback, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { register } from "../../api/auth";
import { ApiError } from "../../api/request";
import { useAppState } from "../../hooks/useAppState";

const Register = () => {
  const navigate = useNavigate();
  const { setLoading } = useAppState();

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!agreed) {
        setError("Please accept the agreement first.");
        return;
      }
      setError("");
      setLoading(true);
      try {
        await register({ id, password, confirmPassword });
        navigate("/login", { replace: true });
      } catch (err) {
        const message = err instanceof ApiError ? err.message : "Register failed, please retry.";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [agreed, confirmPassword, id, navigate, password, setLoading],
  );

  return (
    <section className="auth-wrap">
      <div className="auth-card">
        <h2>Register</h2>
        <form onSubmit={onSubmit} className="auth-form">
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Account ID" required />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            required
          />
          <label className="agree-row">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            I have read and agree to the user agreement.
          </label>
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="primary-btn">
            Register
          </button>
        </form>
        <div className="auth-footer">
          <Link to="/login">Already have an account? Back to login</Link>
        </div>
      </div>
    </section>
  );
};

export default Register;
