async function sendMessage() {
  const userInput = document.getElementById("userInput").value;
  if (!userInput) return;

  appendMessage("user", userInput);
  document.getElementById("userInput").value = "";

  // Call backend (or directly API if using CORS proxy)
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer YOUR_OPENAI_API_KEY",
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: userInput }],
    }),
  });

  const data = await response.json();
  const aiMessage = data.choices[0].message.content;
  appendMessage("ai", aiMessage);
}

function appendMessage(sender, message) {
  const chatbox = document.getElementById("chatbox");
  const msgDiv = document.createElement("div");
  msgDiv.className = sender;
  msgDiv.textContent = (sender === "user" ? "You: " : "AI: ") + message;
  chatbox.appendChild(msgDiv);
  chatbox.scrollTop = chatbox.scrollHeight;
}
