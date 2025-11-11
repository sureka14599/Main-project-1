const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");

let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

function loadMessages() {
    chatBox.innerHTML = "";
    messages.forEach(msg => displayMessage(msg.text, msg.type, msg.time));
}

function displayMessage(text, type, time) {
    const div = document.createElement("div");
    div.classList.add("message", type);
    div.innerHTML = `
        <div>${text}</div>
        <div class="timestamp">${time}</div>
      `;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const text = messageInput.value.trim();
    if (text === "") return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msg = { text, type: "sent", time };
    messages.push(msg);
    localStorage.setItem("chatMessages", JSON.stringify(messages));

    displayMessage(text, "sent", time);
    messageInput.value = "";

    setTimeout(() => receiveMessage("Got it!"), 1000);
}

function receiveMessage(reply) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msg = { text: reply, type: "received", time };
    messages.push(msg);
    localStorage.setItem("chatMessages", JSON.stringify(messages));
    displayMessage(reply, "received", time);
}

loadMessages();