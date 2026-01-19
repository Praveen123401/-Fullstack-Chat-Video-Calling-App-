import { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { Link } from "react-router";
import "../styles/auth.css";

import useLogin from "../hooks/useLogin";

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const { isPending, error, loginMutation } = useLogin();

  const handleLogin = (e) => {
    e.preventDefault();
    loginMutation(loginData);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-form-section">
          <div className="auth-logo">
            <div className="logo-icon">
              <ShipWheelIcon className="size-6" />
            </div>
            <span className="logo-text">Streamify</span>
          </div>

          {error && (
            <div className="error-message">
              {error?.response?.data?.message || error?.message || "Login failed. Please try again."}
              {error?.response?.status === 403 && error?.response?.data?.message?.includes("verified") && (
                <div className="mt-2">
                  <Link to="/verify-email" className="text-primary underline text-sm">
                    Verify your email now →
                  </Link>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleLogin} className="w-full">
            <div className="auth-form-header">
              <h2>Welcome Back</h2>
              <p>Sign in to continue your learning journey</p>
            </div>

            <div className="form-group">
              <div className="form-field">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="hello@example.com"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={isPending}>
              {isPending ? (
                <>
                  <span className="loading"></span>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>

            <div className="auth-footer">
              Don't have an account? <Link to="/signup">Create one</Link>
            </div>
          </form>
        </div>

        <div className="auth-sidebar">
          <div className="sidebar-content">
            <div className="sidebar-icon">💬</div>
            <h2>Keep Learning</h2>
            <p>Continue your language journey with friends and learners from around the world</p>
            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Real-time messaging</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Video & audio calls</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Track your progress</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;
