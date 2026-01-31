import { createOpenAI } from "@ai-sdk/openai";
import { env } from "@/lib/env";

// DEBUG: Check if the key is actually loading
console.log("🔑 Groq Key Status:", env.GROQ_API_KEY ? "Loaded" : "MISSING");

const groq = createOpenAI({
  baseURL: "https://api.groq.com/openai/v1",
  apiKey: env.GROQ_API_KEY,
});

export const aiModel = groq("llama-3.3-70b-versatile");