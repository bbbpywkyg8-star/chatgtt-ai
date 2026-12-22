
const messageInput = document.getElementById("message");
const sendButton = document.getElementById("send");
const messages = document.getElementById("messages");

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = "message";

  const title = document.createElement("strong");
  title.textContent = sender === "user" ? "Sen" : "Chatgtt AI";

  const content = document.createElement("p");
  content.textContent = text;

  message.appendChild(title);
  message.appendChild(content);
  messages.appendChild(message);

  messages.scrollTop = messages.scrollHeight;
}

async function sendMessage() {
  const text = messageInput.value.trim();

  if (!text) return;

  addMessage(text, "user");
  messageInput.value = "";

  const loading = document.createElement("div");
  loading.className = "message";
  loading.textContent = "Chatgtt düşünüyor...";
  messages.appendChild(loading);

  sendButton.disabled = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text })
    });

    if (!response.ok) {
      throw new Error("Sunucu yanıt vermedi.");
    }

    const data = await response.json();
    loading.remove();

    addMessage(
      data.reply || "Yanıt alınamadı.",
      "assistant"
    );

  } catch (error) {
    loading.remove();
    addMessage(
      "Henüz yapay zekâ sunucusuna bağlanamadım. API bağlantısını kurmamız gerekiyor.",
      "assistant"
    );
  }

  sendButton.disabled = false;
}

sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});
