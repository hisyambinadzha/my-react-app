import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function LoginPage({ login }) {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    // simulate roles
    const role = "admin"; // change to "user" to test
    login(role);

    navigate("/home");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input type="text" placeholder="Enter username" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter password" />
          </div>
          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
