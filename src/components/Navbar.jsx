import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <h2>CraftStudio</h2>
      </Link>
      <div className="nav-links">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/creators" className="nav-link">Creators</Link>
        <Link to="/book/1" className="nav-link">Book</Link>
        <Link to="/videos" className="nav-link">Videos</Link>
        <Link to="/login" className="nav-link">Login</Link>
        <Link to="/register" className="nav-link nav-link-primary">Register</Link>
      </div>
    </nav>
  );
}
