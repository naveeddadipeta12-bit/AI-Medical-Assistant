import "./Fitness.css";

function Fitness() {
  return (
    <div className="fitness">
      <h1>Fitness & Yoga Recommendations</h1>

      <div className="fitness-card">
        <h2>🚶 Daily Walking</h2>
        <p>30 minutes of brisk walking improves heart health and fitness.</p>
      </div>

      <div className="fitness-card">
        <h2>🧘 Yoga for Stress Relief</h2>
        <ul>
          <li>Pranayama - 10 minutes</li>
          <li>Anulom Vilom - 5 minutes</li>
          <li>Meditation - 15 minutes</li>
        </ul>
      </div>

      <div className="fitness-card">
        <h2>💪 Basic Exercises</h2>
        <ul>
          <li>Push-ups - 10 reps</li>
          <li>Squats - 15 reps</li>
          <li>Plank - 30 seconds</li>
        </ul>
      </div>

      <div className="fitness-card">
        <h2>❤️ Heart Health</h2>
        <p>
          Perform light cardio exercises 20–30 minutes daily and stay hydrated.
        </p>
      </div>
    </div>
  );
}

export default Fitness;