import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register, clearError } from "../features/user/userSlice";
import { validateRegister } from "../utils/validators";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.user);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    dispatch(clearError());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateRegister(form);
    if (Object.keys(errs).length) return setErrors(errs);
    const res = await dispatch(register(form));
    if (res.meta.requestStatus === "fulfilled") navigate("/check-email");
  };

  return (
    <div className="auth-page">
      <div className="auth-deco">
        <div className="deco-blob b1"></div>
        <div className="deco-blob b2"></div>
        <div className="deco-grid"></div>
        <div className="auth-tagline">
          <h1>Begin your<br /><em>study log</em> today</h1>
          <p>Join thousands building better<br />learning habits, one entry at a time.</p>
        </div>
      </div>
      <div className="auth-card-wrap">
        <div className="auth-card">
          <div className="auth-card-header">
            <span className="auth-logo">✦ StudyLog</span>
            <h2>Create account</h2>
            <p>Start tracking your learning</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className={`field ${errors.name ? "has-error" : ""}`}>
              <label>Full name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ada Lovelace"
                autoComplete="name"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className={`field ${errors.email ? "has-error" : ""}`}>
              <label>Email address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className={`field ${errors.password ? "has-error" : ""}`}>
              <label>Password</label>
              <div className="input-icon-wrap">
                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                />
                <button type="button" className="icon-btn" onClick={() => setShowPass(!showPass)}>
                  {showPass ? "🙈" : "👁"}
                </button>
              </div>
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <span className="btn-loader"></span> : "Create Account"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;