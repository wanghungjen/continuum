import { Link } from "react-router-dom";
import logo from "./assets/logo.jpeg"; // <-- add this at the TOP of Navbar.jsx

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo / Brand */}
        <div className="navbar-logo">
          <Link to="/" className="navbar-link">
            <img src={logo} alt="Logo" className="logo-img" />
          </Link>
        </div>

        <div className="navbar-right">
          <Link className="navbar-link" to="/">
            Home
          </Link>
          <Link className="navbar-link" to="/features">
            Features
          </Link>
          <Link className="navbar-link" to="/team">
            Team
          </Link>

          <Link className="navbar-cta" to="/contact">
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
