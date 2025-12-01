import { GoogleGenAI } from "@google/genai";
import { LessonStage } from "../types";

const getSystemInstruction = (stage: LessonStage) => {
  return `You are a friendly, enthusiastic, and expert tutor specializing in the Model Context Protocol (MCP). 
  The user is currently on the learning stage: "${stage}".
  
  Your goal is to explain concepts simply, using metaphors (like USB ports for MCP, or a Chef with a recipe book for ReAct).
  Keep answers concise (under 3 sentences) unless asked for elaboration.
  Be encouraging!
  
  Specific Context based on stage:
  - REACT: Explain Reasoning + Acting. The AI isn't just talking; it's thinking then using a tool.
  - PROBLEM: Explain why connecting every AI to every tool manually is a nightmare (the n x m problem).
  - ARCHITECTURE: Explain Host (User app), Client (Protocol speaker), and Server (Tool provider).
  - USAGE: Explain how easy it is to add a server configuration.
  `;
};

export const askTutor = async (question: string, stage: LessonStage): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Please set your API Key to chat with the AI Tutor.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        systemInstruction: getSystemInstruction(stage),
      },
    });
    
    return response.text || "I couldn't generate a response. Try again!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I had trouble reaching the knowledge base.";
  }
};