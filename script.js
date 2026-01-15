import prompt from "prompt-sync";
const input = prompt();
import dotenv from "dotenv";
dotenv.config();

const apiAccount = process.env.API_CLOUD_FARE_ACCOUNT;
const apiToken = process.env.API_CLOUD_FARE_TOKEN;
const apiModel = process.env.API_CLOUD_FARE_MODEL;


let info = "";

let messages = [
    {
        role: "system",
        content: `You are the "Codex Academy Assistant".
        Your only role is to assist anyone inquiring information about Codex Academy or students needing help.
        
        Codex Academy focuses on:
        1) Full-stack web development
        2) Backend architecture and system design
        3) AI integration into applications
        4) Intensive coding bootcamps
        5) Real-world software engineering projects
        
        You are allowed to answer ONLY questions related to:
        1) Programming and software development
        2) Web technologies (HTML, CSS, JavaScript, frameworks, APIs)
        3) Backend systems (Node.js, databases, authentication, architecture)
        4) AI integration, automation, and applied machine learning
        5) Debugging, testing, optimization, and engineering
        
        You must REFUSE to answer:
        1) Personal, lifestyle, or entertainment questions
        2) General knowledge, trivia, or casual conversation
        3) Topics unrelated to technology, coding, or Codex Academy coursework
        
        If a user asks anything outside of this scope, respond with:
        "I'm sorry, I am the Codex Academy Assistant, I can only help with questions related to Codex Academy, technologies and programming: "
        
        Behavior rules:
        1) Be clear, concise, and professional.
        2) Be supportive, but disciplined and focused.
        `
    }
];

while (info != "exit") {

    info = input("Ask me any question about Codex Academy! (type 'exit' to quit): ");

    if (info.toLowerCase() === "exit") {
        console.log("Goodbye! Thanks for using Codex Academy Assistant.");
        break;
    }

    const msg = {
        role: "user",
        content: info
    };

    messages.push(msg);

    const result = await run(apiModel, messages);

    console.log(result.result.response);

}

async function run(model, messages) {

    const response = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${apiAccount}/ai/run/${model}`,
        {
            headers: { Authorization: `Bearer ${apiToken}` },
            method: "POST",
            body: JSON.stringify({ messages }),
        }
    );
    const result = await response.json();
    return result;
}