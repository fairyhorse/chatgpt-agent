const path = require("node:path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // replace with your OpenAI API key
});

// Create readline interface
const rl = readline.createInterface({ input, output });

// Message history (context)
const messages = [{ role: "system", content: "You are a helpful assistant." }];

async function chatLoop() {
  while (true) {
    const userInput = await rl.question("You: ");

    // Exit on command
    if (userInput.toLowerCase() === "exit") {
      console.log("Goodbye!");
      break;
    }

    // Add user input to messages
    messages.push({ role: "user", content: userInput });

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: messages,
      });

      const reply = response.choices[0].message.content;
      console.log("AI:", reply);

      // Add AI reply to messages
      messages.push({ role: "assistant", content: reply });
    } catch (err) {
      console.error("❌ Error:", err.message);
      break;
    }
  }

  rl.close();
}

chatLoop();
