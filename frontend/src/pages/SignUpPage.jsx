import { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { Link } from "react-router";
import "../styles/auth.css";

import useSignUp from "../hooks/useSignUp";

const SignUpPage = () => {
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { isPending, error, signupMutation } = useSignUp();

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation(signupData);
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
              {error?.response?.data?.message || error?.message || "Sign up failed. Please try again."}
            </div>
          )}

          <form onSubmit={handleSignup} className="w-full">
            <div className="auth-form-header">
              <h2>Create Account</h2>
              <p>Join millions connecting through language</p>
            </div>

            <div className="form-group">
              <div className="form-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={signupData.fullName}
                  onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="john@gmail.com"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                  required
                />
                <div className="help-text">Must be at least 6 characters</div>
              </div>

              <div className="checkbox-group">
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">
                  I agree to the <a href="#">terms of service</a> and <a href="#">privacy policy</a>
                </label>
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={isPending}>
              {isPending ? (
                <>
                  <span className="loading"></span>
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </button>

            <div className="auth-footer">
              Already have an account? <Link to="/login">Sign in</Link>
            </div>
          </form>
        </div>

        <div className="auth-sidebar">
          <div className="sidebar-content">
            <div className="sidebar-icon">🚀</div>
            <h2>Start Learning</h2>
            <p>Connect with language learners worldwide and practice together in real-time</p>
            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Live video & voice calls</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>AI-powered tools</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <span>Instant messaging</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
