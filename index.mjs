const response = await fetch("http://localhost:11434/api/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "qwen2.5:1.5b",
    stream: false,
    messages: [
      {
        role: "system",
        content:
          "You are helping summarize engineering architecture notes clearly and concisely.",
      },
      {
        role: "user",
        content:
          "Summarize this pipeline in 3 bullets: Resolve → Rate Check → Execute → Transform → Record.",
      },
    ],
  }),
});

if (!response.ok) {
  throw new Error(`Ollama API failed: ${response.status} ${response.statusText}`);
}

const data = await response.json();

console.log("\nOllama response:\n");
console.log(data.message.content);
