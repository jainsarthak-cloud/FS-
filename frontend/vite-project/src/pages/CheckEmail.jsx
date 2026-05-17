import { Link } from "react-router-dom";

const CheckEmail = () => {
  return (
    <div className="simple-page">
      <div className="simple-card">
        <div className="icon-circle">✉️</div>
        <h2>Check your inbox</h2>
        <p>We've sent a verification link to your email address. Click the link to activate your account.</p>
        <p className="hint">Didn't receive it? Check your spam folder or try registering again.</p>
        <Link to="/login" className="btn-primary inline">Back to Sign In</Link>
      </div>
    </div>
  );
};

export default CheckEmail;