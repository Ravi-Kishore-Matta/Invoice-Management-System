import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        Invoice<span>Pro</span>
      </div>

      <div className="navbar-links">
        <Link
          to="/home"
          className={location.pathname === "/home" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/invoice"
          className={location.pathname === "/invoice" ? "active" : ""}
        >
          Add Invoice
        </Link>
      </div>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </nav>
  );
}
