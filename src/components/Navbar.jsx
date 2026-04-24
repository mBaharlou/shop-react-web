import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M3.5 5h2.4l2.1 10.2a2 2 0 0 0 2 1.6h6.8a2 2 0 0 0 1.9-1.4l1.1-4.4H7.2" />
              <path d="M10 20h.01" />
              <path d="M17 20h.01" />
            </svg>
          </span>
          <span className="brand-text">bhShop</span>
        </Link>
        <div className="navbar-links" aria-label="Main navigation">
          <NavLink to="/" className="navbar-link">
            Home
          </NavLink>
          <NavLink to="/checkout" className="navbar-link">
            Cart
          </NavLink>
        </div>
        <div className="navbar-auth">
          <div className="navbar-auth-links">
            <Link to="/auth" className="btn btn-secondary">
              Login
            </Link>
            <Link to="/auth" className="btn btn-primary">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
