import Navbar from "../components/Navbar";
import "../styles/app.css";

export default function MainLayout({ children, logout }) {
  return (
    <div className="app-root">
      <Navbar onLogout={logout} />

      <div className="page-container">
        {children}
      </div>
    </div>
  );
}