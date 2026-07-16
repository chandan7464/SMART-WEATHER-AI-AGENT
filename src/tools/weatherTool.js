import { Type } from "@google/genai";
import { getWeather } from "../services/weatherService.js";

// Function executed when Gemini calls the tool
export async function weatherInformation({ location }) {
    return await getWeather(location);
}

// Tool declaration for Gemini
export const weatherTool = {
    name: "weatherInformation",
    description:
        "Fetches the current weather information for a given city using the OpenWeather API.",
    parameters: {
        type: Type.OBJECT,
        properties: {
            location: {
                type: Type.STRING,
                description:
                    "Name of the city whose weather information should be fetched.",
            },
        },
        required: ["location"],
    },
};

// Register tools
export const tools = [
    {
        functionDeclarations: [weatherTool],
    },
];

// Map tool names to functions
export const toolFunctions = {
    weatherInformation,
};