require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

async function main() {
  try {
    console.log(
      "KEY:",
      process.env.GEMINI_API_KEY ? "FOUND" : "NOT FOUND"
    );

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say hello in one sentence.",
    });

    console.log(response.text);
  } catch (error) {
    console.error("ERROR:");
    console.error(error);
  }
}

main();