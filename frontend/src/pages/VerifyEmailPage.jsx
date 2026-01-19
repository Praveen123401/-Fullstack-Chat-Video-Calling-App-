import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Shield, CheckCircle2, XCircle, Loader, RefreshCw } from "lucide-react";
import { toast } from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

const VerifyEmailPage = () => {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null); // 'success', 'error', null
  const navigate = useNavigate();

  // Parse URL parameters on component mount
  useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const urlEmail = params.get("email");
    if (urlToken) setToken(urlToken);
    if (urlEmail) setEmail(urlEmail);
  });

  const handleVerify = async (e) => {
    e.preventDefault();
    
    if (!email || !token) {
      toast.error("Email and verification token are required");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post("/auth/verify-email", {
        email,
        token,
      });

      setVerificationStatus("success");
      toast.success(response.data.message || "Email verified successfully!");
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      setVerificationStatus("error");
      toast.error(error.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    setResending(true);
    try {
      const response = await axiosInstance.post("/auth/resend-verification", {
        email,
      });

      toast.success(response.data.message || "Verification email sent!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to resend verification");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <div className="bg-primary/10 p-4 rounded-full">
                <Shield className="w-12 h-12 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl font-bold">Verify Your Email</h2>
            <p className="text-base-content/60 mt-2">
              Enter your verification token to activate your account
            </p>
          </div>

          {/* Success State */}
          {verificationStatus === "success" && (
            <div className="alert alert-success mb-4">
              <CheckCircle2 className="w-5 h-5" />
              <div>
                <h3 className="font-bold">Email Verified!</h3>
                <p className="text-sm">Redirecting to login...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {verificationStatus === "error" && (
            <div className="alert alert-error mb-4">
              <XCircle className="w-5 h-5" />
              <div>
                <h3 className="font-bold">Verification Failed</h3>
                <p className="text-sm">The token may be invalid or expired</p>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </span>
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Verification Token
                </span>
              </label>
              <input
                type="text"
                placeholder="Enter your verification token"
                className="input input-bordered w-full font-mono text-sm"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">
                  Check your email for the verification token
                </span>
              </label>
            </div>

            <button
              type="submit"
              className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
              disabled={loading || verificationStatus === "success"}
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Verify Email
                </>
              )}
            </button>
          </form>

          {/* Resend Verification */}
          <div className="divider">OR</div>
          
          <button
            onClick={handleResendVerification}
            className={`btn btn-outline btn-secondary w-full ${resending ? "loading" : ""}`}
            disabled={resending || !email}
          >
            {resending ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <RefreshCw className="w-5 h-5" />
                Resend Verification Email
              </>
            )}
          </button>

          {/* Back to Login */}
          <div className="text-center mt-4">
            <button
              onClick={() => navigate("/login")}
              className="link link-primary text-sm"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
