import ai from "../config/gemini.js";
import { tools, toolFunctions } from "../tools/weatherTool.js";
import history from "../utils/history.js";

export async function runAgent() {
    while (true) {
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: history,
            config: {
                tools,
            },
        });

        if (result.functionCalls?.length > 0) {
            const functionCall = result.functionCalls[0];

            const { name, args } = functionCall;

            console.log(`\n🔧 Calling Tool: ${name}`);
            console.log(args);

            const toolResponse = await toolFunctions[name](args);

            history.push({
                role: "model",
                parts: [
                    {
                        functionCall,
                    },
                ],
            });

            history.push({
                role: "user",
                parts: [
                    {
                        functionResponse: {
                            name,
                            response: {
                                result: toolResponse,
                            },
                        },
                    },
                ],
            });
        } else {
            history.push({
                role: "model",
                parts: [
                    {
                        text: result.text,
                    },
                ],
            });

            console.log(`\n🤖 AI: ${result.text}\n`);
            break;
        }
    }
}