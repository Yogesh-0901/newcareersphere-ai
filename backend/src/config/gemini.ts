import { GoogleGenAI } from '@google/genai';
// Lazy initialization of the Gemini client
let aiClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key !== "") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: key,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
        console.log("Successfully initialized real-time Google GenAI client.");
      } catch (err) {
        console.error("Failed to initialize Google GenAI SDK:", err);
      }
    } else {
      console.warn("GEMINI_API_KEY is not defined. Using high-fidelity smart backup generator.");
    }
  }
  return aiClient;
}
export { getGemini };
