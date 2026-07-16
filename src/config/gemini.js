import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY?.trim();

if (!apiKey) {
    throw new Error(
        "❌ GEMINI_API_KEY is missing. Please add it to your .env file."
    );
}

const ai = new GoogleGenAI({
    apiKey,
});

export default ai;