
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar({ onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-left">My Web App</div>

      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
      </ul>

      <button className="nav-logout" onClick={onLogout}>Logout</button>
    </nav>
  );
}
