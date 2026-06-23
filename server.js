require("dotenv").config();

console.log(
  "API KEY:",
  process.env.GEMINI_API_KEY ? "FOUND" : "NOT FOUND"
);

const express = require("express");
const cors = require("cors");

const consultationRoutes = require("./routes/consultationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Consultation API
app.use("/api/consultation", consultationRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("AI Medical Assistant Backend Running");
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});