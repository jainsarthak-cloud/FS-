import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/user/userSlice";

const Navbar = () => {
    const { user } = useSelector((s) => s.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await dispatch(logout());
        navigate("/login");
    };

    const isActive = (path) => location.pathname === path;

    if (!user) return null;

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link to="/dashboard" className="navbar-logo">
                    <span className="logo-icon">✦</span>
                    <span className="logo-text">StudyLog</span>
                </Link>

                <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
                    <Link to="/dashboard" className={`nav-link ${isActive("/dashboard") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>
                        Dashboard
                    </Link>
                    <Link to="/journal/new" className={`nav-link ${isActive("/journal/new") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>
                        New Entry
                    </Link>
                    <Link to="/profile" className={`nav-link ${isActive("/profile") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>
                        Profile
                    </Link>
                    <button className="nav-logout" onClick={handleLogout}>Sign Out</button>
                </div>

                <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;