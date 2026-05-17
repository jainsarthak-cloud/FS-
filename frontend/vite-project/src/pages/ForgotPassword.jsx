import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../services/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return setError("Email is required");
    setStatus("loading");
    try {
      await forgotPassword({ email });
      setStatus("sent");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="simple-page">
        <div className="simple-card">
          <div className="icon-circle">📬</div>
          <h2>Reset link sent!</h2>
          <p>Check your email for a link to reset your password. The link expires in 15 minutes.</p>
          <Link to="/login" className="btn-primary inline">Back to Sign In</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-deco">
        <div className="deco-blob b1"></div>
        <div className="deco-blob b2"></div>
        <div className="deco-grid"></div>
        <div className="auth-tagline">
          <h1>Reset your<br /><em>password</em></h1>
          <p>We'll send you a secure link<br />to get back in.</p>
        </div>
      </div>
      <div className="auth-card-wrap">
        <div className="auth-card">
          <div className="auth-card-header">
            <span className="auth-logo">✦ StudyLog</span>
            <h2>Forgot password?</h2>
            <p>Enter your email and we'll send a reset link</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field">
              <label>Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                placeholder="you@example.com"
              />
            </div>
            <button type="submit" className="btn-primary" disabled={status === "loading"}>
              {status === "loading" ? <span className="btn-loader"></span> : "Send Reset Link"}
            </button>
          </form>

          <p className="auth-switch">
            Remembered it? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;