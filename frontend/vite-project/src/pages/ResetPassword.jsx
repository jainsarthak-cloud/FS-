import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updatePassword } from "../services/api";

const ResetPassword = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) return setError("Password must be at least 6 characters");
    if (password !== confirm) return setError("Passwords do not match");
    setLoading(true);
    try {
      await updatePassword(userId, { password });
      navigate("/login", { state: { message: "Password updated successfully! Please sign in." } });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-deco">
        <div className="deco-blob b1"></div>
        <div className="deco-blob b2"></div>
        <div className="deco-grid"></div>
        <div className="auth-tagline">
          <h1>Create a new<br /><em>password</em></h1>
          <p>Make it strong and memorable.</p>
        </div>
      </div>
      <div className="auth-card-wrap">
        <div className="auth-card">
          <div className="auth-card-header">
            <span className="auth-logo">✦ StudyLog</span>
            <h2>Set new password</h2>
            <p>Enter your new password below</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="field">
              <label>New password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                placeholder="Minimum 6 characters"
              />
            </div>
            <div className="field">
              <label>Confirm password</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => { setConfirm(e.target.value); setError(""); }}
                placeholder="Repeat your password"
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <span className="btn-loader"></span> : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;