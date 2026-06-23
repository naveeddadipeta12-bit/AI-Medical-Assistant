import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const savedUser = JSON.parse(
      localStorage.getItem("registeredUser")
    );

    if (!savedUser) {
      alert("No registered user found. Please register first.");
      return;
    }

    if (
      email.trim() === savedUser.email &&
      password.trim() === savedUser.password
    ) {
      alert(`Welcome ${savedUser.name}!`);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(savedUser)
      );

      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="overlay">
        <div className="login-card">
          <h1>🏥 AI Medical Assistant</h1>

          <p className="quote">
            "Your Health is Your Greatest Wealth ❤️"
          </p>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>
            Login
          </button>

          <p className="register-link">
            Register first if you don't have an account.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;