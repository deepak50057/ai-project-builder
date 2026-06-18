import { GoogleGenerativeAI } from "@google/generative-ai";

console.log(import.meta.env.VITE_GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
});

export async function generateProjectPlan(userPrompt) {
  try {
    const prompt = `
You are an expert software architect.

Create a project plan for:

"${userPrompt}"

Provide:
1. Project Name
2. Features
3. Tech Stack
4. Folder Structure
5. Database Design
6. Development Steps

Format the response clearly.
`;

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
  console.error(error);

  return `Error: ${error.message}`;
}
}