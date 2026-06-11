import "dotenv/config";
import readline from "readline/promises";
import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage, tool, createAgent } from "langchain";
import { sendemail } from "./mail.service.js";
import * as z from "zod";

const emailtool = tool(sendemail, {
    name: "emailtool",
    description: "Use this tool to send emails",
    schema: z.object({
        to: z.string().describe("The recipient email address"),
        html: z.string().describe("The html content of the email"),
        subject: z.string().describe("The subject of the email"),
    }),
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const model = new ChatMistralAI({
    model: "mistral-small-latest",
});

const agent = createAgent({
    model,
    tools: [emailtool],
});

const messages = [];

while (true) {
    const userinput = await rl.question("👤 You: ");

    messages.push(new HumanMessage(userinput));

    const response = await agent.invoke({
        messages,
    });

    const aiMessage = response.messages[response.messages.length - 1];

    messages.push(aiMessage);

    console.log("\n🤖 AI:");
    console.log(aiMessage.content);
    console.log("\n----------------------------------\n");
}