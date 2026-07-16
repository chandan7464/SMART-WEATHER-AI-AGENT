# 🌦️ Smart Weather AI Agent

An AI-powered weather assistant built using **Node.js**, **Google Gemini Function Calling**, and the **OpenWeather API**. The assistant intelligently invokes external tools to retrieve real-time weather information and responds conversationally.

---

## 🚀 Features

- 🤖 Google Gemini AI Integration
- 🌍 Real-Time Weather Information
- 🔧 Function Calling (Tool Calling)
- 💬 Conversational Memory
- 📦 Modular Project Structure
- 🔒 Environment Variable Support
- ⚡ Clean Error Handling

---

## 🛠️ Tech Stack

- JavaScript (ES6)
- Node.js
- Google Gemini API
- OpenWeather API
- dotenv
- readline-sync

---

## 📂 Project Structure

```
smart-weather-ai-agent/
│
├── src/
│   ├── agent/
│   │   └── weatherAgent.js
│   │
│   ├── config/
│   │   └── gemini.js
│   │
│   ├── services/
│   │   └── weatherService.js
│   │
│   ├── tools/
│   │   └── weatherTool.js
│   │
│   ├── utils/
│   │   └── history.js
│   │
│   └── index.js
│
├── screenshots/
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── LICENSE
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/smart-weather-ai-agent.git
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
GEMINI_API_KEY=your_gemini_api_key
OPENWEATHER_API_KEY=your_openweather_api_key
```

Run the application

```bash
npm start
```

---

## 💬 Example

```
You: What's the weather in Delhi?

AI:
The current weather in Delhi is 34°C with scattered clouds.
Humidity is 61%.
Wind Speed is 4.8 m/s.
```

---

## 📸 Screenshots

Add screenshots of the application inside the **screenshots/** folder.

---

## 🎯 Future Improvements

- 5-Day Weather Forecast
- Air Quality Index (AQI)
- UV Index
- Weather Alerts
- Voice Assistant
- React Frontend
- Docker Support
- Deployment on Render / AWS

---

## 👨‍💻 Author

**Chandan Kumar**

GitHub:
https://github.com/chandan7464

LinkedIn:
https://linkedin.com/in//chandan-kumar-59a309221/

---

## 📄 License

This project is licensed under the MIT License.