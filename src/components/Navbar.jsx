import { Link } from "react-router-dom";
import "./Navbar.jsx";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">AR eBook</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>

      </ul>

      <Link to="/launch-ar" className="ar-btn">Launch AR</Link>
    </nav>
  );
}
