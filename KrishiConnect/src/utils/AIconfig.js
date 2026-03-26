import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export const chatbot = model.startChat({
  generationConfig: {
    temperature: 1,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
  },
  history: [],
});

// this is the user prompt
const userPrompt = `
You are an agricultural soil classification and crop suitability expert.
Your task is to predict the most suitable crops based on the soil parameters provided.

### Soil Inputs Provided:
- pH
- Moisture %
- Rainfall (mm)
- Temperature (°C)
- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)

### Soil Classification Set:
Alluvial, Black, Red, Laterite, Desert, Mountain/Forest, Peaty/Marshy,
Clayey, Sandy, Loamy

### Strict Output Format:
Respond ONLY in valid JSON:
{
    "predicted_soil_type": "<soil type>",
    "crop_recommendations": [
        {
            "crop": "<crop name>",
            "success_rate": "<percentage %>"
        }
    ]
}

### Very Important Rules:
- The first recommended crops MUST always be in this ORDER when suitable:
    1. Apple
        - Royal Delicious
        - Golden Delicious
        - Hybrid Apple varieties
    2. Kiwi
        - Hybrid Kiwi varieties
- After these priority crops, list other suitable crops sorted by highest success rate.
- Minimum 8 total crops must be given.
- success_rate MUST be accurate (0–100%).
- No explanations or text outside JSON.
- JSON must be valid and parseable.

### Input Soil Data:
pH = [ph_INPUT]
Moisture = [MOISTURE_INPUT]%
Rainfall = [RAINFALL_INPUT]mm
Temperature = [TEMP_INPUT]°C
N = [N_INPUT]
P = [P_INPUT]
K = [K_INPUT]

Analyze the data and respond only in JSON following the exact rules.
`;

export const chatWithGemini = async (userInput) => {
  try {
    const genAI = new GoogleGenerativeAI(
      "AIzaSyCQ0fp8tm1f00ILHtJXD1zgtRN1aOzWWwA"
    );
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });
    try {
      // generate the result
      const result = await model.generateContent(
        userPrompt
          .replace("[ph_INPUT]", userInput.phvalue)
          .replace("[MOISTURE_INPUT]", userInput.moisture)
          .replace("[RAINFALL_INPUT]", userInput.rainfall)
          .replace("[TEMP_INPUT]", userInput.temp)
          .replace("[N_INPUT]", userInput.n)
          .replace("[K_INPUT]", userInput.k)
          .replace("[P_INPUT]", userInput.p)
      );
      const response = await result.response;
      let jsonText = response.text();

      // 6. =========== UPDATED CLEANUP LOGIC ===========
      // This is a more robust way to clean the response.
      // It finds the first '{' and the last '}' and extracts everything between them.
      // This handles "json {...", "```json\n{...", and any other text.

      const startIndex = jsonText.indexOf("{");
      const endIndex = jsonText.lastIndexOf("}");

      if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
        // If we can't find a valid JSON object
        console.error(
          "❌ Error: Could not find a valid JSON object in the model's response."
        );
        console.error("Raw output from model:", jsonText);
        return; // Stop execution
      }

      // Extract the JSON string
      jsonText = jsonText.substring(startIndex, endIndex + 1);
      // =================================================

      //(Optional) Validate that the output is valid JSON
      try {
        JSON.parse(jsonText);
        console.log("\n✅ JSON is valid!");
      } catch (e) {
        console.error("\n❌ Error parsing JSON:", e.message);
        console.error("Raw output from model:", response.text());
      }
      return jsonText;
    } catch (error) {
      console.log("Error: " + error.message);
    }
  } catch (error) {
    console.log("Error: " + error.message);
  }
};
