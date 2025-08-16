import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function getQuestions() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
Generate 10 unique multiple-choice questions related to Web Development 
(HTML, CSS, JavaScript, React, Next.js, or general frontend concepts).

Rules:
1. Do not repeat any question wording or topic (strictly avoid repetition).
2. Randomize topics and difficulty — start with easy and increase difficulty gradually.
3. Return ONLY in pure JSON format as an array of objects:

[
  {
    "question": "string",
    "options": ["option1", "option2", "option3", "option4"],
    "answer": "correct option text"
  },
  ...
]

No explanations, no markdown, no extra text.
`;

  const result = await model.generateContent(prompt);
  let text = result.response.text();
  text = text.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse Gemini response:", error, text);
    throw error;
  }
}
