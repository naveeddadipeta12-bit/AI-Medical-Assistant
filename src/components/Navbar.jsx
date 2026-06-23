import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("loggedInUser"));
  } catch (error) {
    user = null;
  }

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo-section">
        <div className="logo-icon">🩺</div>
        <h2>AI Medical Assistant</h2>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/consultation">Consultation</Link>
        <Link to="/diet">Diet</Link>
        <Link to="/fitness">Fitness</Link>
        <Link to="/history">History</Link>
        <Link to="/reports">Reports</Link>
      </div>

      <div className="user-section">
        <span className="user-name">
          👋 {user?.name || "User"}
        </span>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;