import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("verifying");

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/auth/verify/${token}`, { withCredentials: true })
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [token]);

  return (
    <div className="simple-page">
      <div className="simple-card">
        {status === "verifying" && (
          <>
            <div className="icon-circle spinning">⟳</div>
            <h2>Verifying your email…</h2>
          </>
        )}
        {status === "success" && (
          <>
            <div className="icon-circle">✅</div>
            <h2>Email Verified!</h2>
            <p>Your account is now active. You can sign in.</p>
            <Link to="/login" className="btn-primary inline">Go to Sign In</Link>
          </>
        )}
        {status === "error" && (
          <>
            <div className="icon-circle">❌</div>
            <h2>Verification Failed</h2>
            <p>This link may be expired or invalid. Please register again.</p>
            <Link to="/register" className="btn-primary inline">Register Again</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;