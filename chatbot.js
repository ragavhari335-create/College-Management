// =========================================
// AI College Assistant
// chatbot.js
// =========================================

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const quickBtns = document.querySelectorAll(".quick-btn");

// Send button
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

// Quick Buttons
quickBtns.forEach(btn => {

    btn.addEventListener("click", function () {

        userInput.value = this.innerText;

        sendMessage();

    });

});

// Main Function

function sendMessage() {

    let message = userInput.value.trim();

    if (message === "")
        return;

    addUserMessage(message);

    userInput.value = "";

    showTyping();

    setTimeout(() => {

        removeTyping();

        botReply(message);

    }, 1000);

}

// User Bubble

function addUserMessage(message) {

    const div = document.createElement("div");

    div.className = "user-message";

    div.innerHTML =

        `
        ${message}
        <div class="message-time">
        ${getTime()}
        </div>
        `;

    chatBox.appendChild(div);

    scrollBottom();

}

// Bot Reply

function botReply(message) {

    message = message.toLowerCase();

    let answer = "❌ Sorry, I don't understand your question.<br><br>Please try asking about:<br><br>• Fees<br>• Hostel<br>• Placement<br>• Library<br>• Transport<br>• Departments";

    for (let key in responses) {

        if (message.includes(key)) {

            answer = responses[key];

            break;

        }

    }

    const div = document.createElement("div");

    div.className = "bot-message";

    div.innerHTML =

        `
        ${answer}
        <div class="message-time">
        ${getTime()}
        </div>
        `;

    chatBox.appendChild(div);

    speak(answer);

    scrollBottom();

}

// Typing Animation

function showTyping() {

    const typing = document.createElement("div");

    typing.className = "typing";

    typing.id = "typing";

    typing.innerHTML =

        `
        <span></span>
        <span></span>
        <span></span>
        `;

    chatBox.appendChild(typing);

    scrollBottom();

}

function removeTyping() {

    const typing = document.getElementById("typing");

    if (typing)
        typing.remove();

}

// Time

function getTime() {

    return new Date().toLocaleTimeString([], {

        hour: '2-digit',

        minute: '2-digit'

    });

}

// Scroll

function scrollBottom() {

    chatBox.scrollTop = chatBox.scrollHeight;

}

// Voice Reply

function speak(text) {

    if ('speechSynthesis' in window) {

        const speech = new SpeechSynthesisUtterance();

        speech.text = text.replace(/<[^>]*>/g, "");

        speech.rate = 1;

        speech.pitch = 1;

        speech.volume = 1;

        window.speechSynthesis.speak(speech);

    }

}

// Voice Input

const voiceBtn = document.getElementById("voiceBtn");

if ('webkitSpeechRecognition' in window) {

    const recognition = new webkitSpeechRecognition();

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;

    voiceBtn.addEventListener("click", () => {

        recognition.start();

    });

    recognition.onresult = function (event) {

        userInput.value = event.results[0][0].transcript;

        sendMessage();

    };

} else {

    voiceBtn.style.display = "none";

}