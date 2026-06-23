import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("loggedInUser"));
  } catch {
    user = null;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome {user?.name || "User"} 👋</h1>
        <p>Your Health, Our Priority ❤️</p>
      </div>

      <div className="dashboard-cards">
        <Link
          to="/consultation"
          className="card"
          style={{ background: "#2563eb", color: "white" }}
        >
          <h2>🏥 Consultation</h2>
          <p>Get AI Medical Guidance</p>
        </Link>

        <Link
          to="/diet"
          className="card"
          style={{ background: "#10b981", color: "white" }}
        >
          <h2>🥗 Diet</h2>
          <p>Healthy Food Recommendations</p>
        </Link>

        <Link
          to="/fitness"
          className="card"
          style={{ background: "#f59e0b", color: "white" }}
        >
          <h2>🏃 Fitness</h2>
          <p>Exercise & Yoga Plans</p>
        </Link>

        <Link
          to="/history"
          className="card"
          style={{ background: "#8b5cf6", color: "white" }}
        >
          <h2>📋 History</h2>
          <p>View Consultation History</p>
        </Link>

        <Link
          to="/reports"
          className="card"
          style={{ background: "#ef4444", color: "white" }}
        >
          <h2>📄 Reports</h2>
          <p>Download Medical Reports</p>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;