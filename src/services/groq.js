import Groq from "groq-sdk";

console.log(import.meta.env.VITE_GROQ_API_KEY);
const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function generateProjectPlan(userPrompt) {
  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `
You are a senior software architect.

For every project idea generate:

# Project Name

# Problem Statement

# Features

# User Roles

# Tech Stack

# Folder Structure

# Database Design

# API Endpoints

# Development Roadmap

# Future Enhancements

Make the response professional and detailed.
          `,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error(error);
    return `Error: ${error.message}`;
  }
}