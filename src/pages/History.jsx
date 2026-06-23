import { useEffect, useState } from "react";
import "./History.css";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const savedHistory = JSON.parse(
        localStorage.getItem("consultationHistory")
      ) || [];

      setHistory(savedHistory);
    } catch (error) {
      console.error(error);
      setHistory([]);
    }
  }, []);

  return (
    <div className="history-page">
      <h1>📋 Patient Consultation History</h1>

      {history.length === 0 ? (
        <p>No consultation history found.</p>
      ) : (
        history.map((item, index) => (
          <div key={index} className="history-card">
            <h3>Consultation #{index + 1}</h3>

            <p>
              <strong>Symptoms:</strong> {item.symptoms}
            </p>

            <p>
              <strong>Age:</strong> {item.age}
            </p>

            <p>
              <strong>Weight:</strong> {item.weight}
            </p>

            <p>
              <strong>Duration:</strong> {item.duration}
            </p>

            <p>
              <strong>Date:</strong> {item.date}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default History;