import readline from "readline-sync";
import { runAgent } from "./agent/weatherAgent.js";
import history from "./utils/history.js";

console.clear();

console.log("===========================================");
console.log("      🌦️ Smart Weather AI Agent");
console.log("===========================================");
console.log("Ask anything about the weather.");
console.log("Type 'exit' to quit.");
console.log("===========================================\n");

async function startChat() {
    while (true) {
        const question = readline.question("You: ");

        if (question.trim().toLowerCase() === "exit") {
            console.log("\n👋 Goodbye! Have a great day.");
            process.exit(0);
        }

        history.push({
            role: "user",
            parts: [
                {
                    text: question,
                },
            ],
        });

        try {
            await runAgent();
        } catch (error) {
            console.error("\n❌ Error:", error.message);
        }
    }
}

startChat();
