import { OpenAIStream, StreamingTextResponse } from 'ai';
import OpenAI from 'openai';
import { env } from "@/lib/env";

// Create an OpenAI client (configured for Groq)
const groq = new OpenAI({
  apiKey: env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
});

// IMPORTANT: Set runtime to edge for best streaming performance
export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages, systemContext } = await req.json();

  // Combine system context with the user's messages
  const initialSystemMessage = {
    role: 'system',
    content: `You are an expert developer assistant. 
    Context: ${systemContext || "No specific project context provided."}
    Answer technical questions concisely and accurately.`,
  };

  // Call Groq using the raw OpenAI client
  const response = await groq.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    stream: true,
    messages: [initialSystemMessage, ...messages],
  });

  // Convert the response into a friendly stream
  const stream = OpenAIStream(response);
  
  // Return the stream
  return new StreamingTextResponse(stream);
}