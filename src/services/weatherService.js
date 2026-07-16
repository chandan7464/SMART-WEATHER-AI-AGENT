import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY?.trim();

if (!API_KEY) {
    throw new Error("Missing OPENWEATHER_API_KEY environment variable.");
}

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function getWeather(location) {
    try {
        const response = await fetch(
            `${BASE_URL}?q=${encodeURIComponent(location)}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`City "${location}" not found.`);
            }

            throw new Error("Failed to fetch weather information.");
        }

        const data = await response.json();

        return {
            city: data.name,
            country: data.sys.country,
            temperature: data.main.temp,
            feelsLike: data.main.feels_like,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            weather: data.weather[0].main,
            description: data.weather[0].description,
            windSpeed: data.wind.speed,
            visibility: data.visibility,
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        };
    }
}