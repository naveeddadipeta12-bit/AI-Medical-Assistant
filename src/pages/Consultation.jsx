import { useState } from "react";
import axios from "axios";
import "./Consultation.css";

function Consultation() {
  const [step, setStep] = useState(1);
  const [analysis, setAnalysis] = useState("");

  const [data, setData] = useState({
    symptoms: "",
    age: "",
    weight: "",
    duration: "",
    history: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const submitConsultation = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/consultation",
        data
      );

      setAnalysis(response.data.analysis);

      // Save consultation history
      const oldHistory =
        JSON.parse(localStorage.getItem("consultationHistory")) || [];

      oldHistory.push({
        symptoms: data.symptoms,
        age: data.age,
        weight: data.weight,
        duration: data.duration,
        history: data.history,
        date: new Date().toLocaleString(),
      });

      localStorage.setItem(
        "consultationHistory",
        JSON.stringify(oldHistory)
      );

      alert("Consultation submitted successfully!");

      setStep(5);
    } catch (error) {
      console.error(error);
      alert("Error submitting consultation");
    }
  };

  return (
    <div className="consultation">
      <h1>🏥 AI Doctor Consultation</h1>

      {step === 1 && (
        <div className="box">
          <h2>Step 1: Symptoms</h2>

          <textarea
            name="symptoms"
            placeholder="Describe your symptoms..."
            value={data.symptoms}
            onChange={handleChange}
          />

          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div className="box">
          <h2>Step 2: Basic Information</h2>

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={data.age}
            onChange={handleChange}
          />

          <input
            type="number"
            name="weight"
            placeholder="Weight (kg)"
            value={data.weight}
            onChange={handleChange}
          />

          <input
            type="text"
            name="duration"
            placeholder="How many days have you been sick?"
            value={data.duration}
            onChange={handleChange}
          />

          <div className="btns">
            <button onClick={prevStep}>Back</button>
            <button onClick={nextStep}>Next</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="box">
          <h2>Step 3: Medical History</h2>

          <textarea
            name="history"
            placeholder="Any previous diseases, allergies, surgeries, medications?"
            value={data.history}
            onChange={handleChange}
          />

          <div className="btns">
            <button onClick={prevStep}>Back</button>
            <button onClick={nextStep}>Next</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="box">
          <h2>Confirm Details</h2>

          <p><strong>Symptoms:</strong> {data.symptoms}</p>
          <p><strong>Age:</strong> {data.age}</p>
          <p><strong>Weight:</strong> {data.weight} kg</p>
          <p><strong>Duration:</strong> {data.duration}</p>
          <p><strong>Medical History:</strong> {data.history}</p>

          <div className="btns">
            <button onClick={prevStep}>Back</button>
            <button onClick={submitConsultation}>
              Confirm & Submit
            </button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="box result">
          <h2>📋 AI Medical Report</h2>

          <div
            style={{
              whiteSpace: "pre-wrap",
              textAlign: "left",
              lineHeight: "1.8",
            }}
          >
            {analysis}
          </div>

          <button
            onClick={() => {
              setData({
                symptoms: "",
                age: "",
                weight: "",
                duration: "",
                history: "",
              });

              setAnalysis("");
              setStep(1);
            }}
          >
            Start New Consultation
          </button>
        </div>
      )}
    </div>
  );
}

export default Consultation;