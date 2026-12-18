//beforeworking with it : npm install @google/genai
const { GoogleGenAI } = require('@google/genai')

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })


// to test:
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set");
}

//check the model of gemini
// https://ai.google.dev/gemini-api/docs/models


// GoogleGenerativeAI setup
const MODEL_NAME = "models/gemini-3.5-flash-lite";

const model = async (prompt, options = {}) => {
  const contents = [{ role: "user", parts: [{ text: prompt }] }];

  try {
    // Retry briefly when Gemini is temporarily overloaded (503 "high demand")
    let response;
    for (let attempt = 1; ; attempt++) {
      try {
        response = await genAI.models.generateContent({
          model: MODEL_NAME,
          contents,
          // You can adjust the temperature for more or less randomness in the output
          config: { temperature: 0.1, ...options },
        });
        break;
      } catch (err) {
        if (err.status !== 503 || attempt >= 3) throw err;
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }

    if (process.env.DEBUG_GEMINI === "true") {
      console.log("🔍 FULL Gemini SDK response object:", JSON.stringify(response, null, 2));

      if (response?.text) {
        console.log("Gemini .text property:", response.text);
      } else {
        console.warn("No .text property found on Gemini response");
      }
    }

    return response.text; // return the full object so service can do result.text
  } catch (err) {
    console.error("Gemini API error:", err);
    throw err;
  }
};

module.exports = model;