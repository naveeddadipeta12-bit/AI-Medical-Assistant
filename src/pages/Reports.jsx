import "./Reports.css";

function Reports() {
  const history =
    JSON.parse(localStorage.getItem("consultationHistory")) || [];

  const latestReport =
    history.length > 0 ? history[history.length - 1] : null;

  return (
    <div className="reports-page">
      <h1>📄 Medical Reports</h1>

      {!latestReport ? (
        <p>No reports available yet. Submit a consultation first.</p>
      ) : (
        <div className="report-card">
          <h2>Latest Consultation</h2>

          <p><strong>Symptoms:</strong> {latestReport.symptoms}</p>
          <p><strong>Age:</strong> {latestReport.age}</p>
          <p><strong>Weight:</strong> {latestReport.weight}</p>
          <p><strong>Duration:</strong> {latestReport.duration}</p>
          <p><strong>Date:</strong> {latestReport.date}</p>

          <button onClick={() => window.print()}>
            Download Report
          </button>
        </div>
      )}
    </div>
  );
}

export default Reports;