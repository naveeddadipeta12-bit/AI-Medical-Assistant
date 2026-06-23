import { Link } from "react-router-dom";
import hero from "../assets/hero.png";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>🏥 AI Medical Assistant</h1>

          <p className="tagline">
            Your Health, Our Priority ❤️
          </p>

          <p className="description">
            Get AI-powered medical guidance, diet plans,
            fitness recommendations, consultation history,
            and health reports all in one place.
          </p>

          <div className="home-buttons">
            <Link to="/login" className="btn login-btn">
              Login
            </Link>

            <Link to="/register" className="btn register-btn">
              Register
            </Link>
          </div>

          <div className="quote">
            "A healthy outside starts from the inside."
          </div>
        </div>

        <div className="hero-image">
          <img src={hero} alt="Healthcare" />
        </div>
      </div>
    </div>
  );
}

export default Home;