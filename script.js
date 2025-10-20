const chatMessages = document.getElementById("chat-messages"); 
const userInput = document.getElementById("user-input"); 
const sendBtn = document.getElementById("send-btn"); 
const typingIndicator = document.getElementById("typing-indicator"); 
function addMessage(message, isUser) { 
const messageElement = document.createElement("div"); 
messageElement.classList.add("message", isUser ? "user-message" : "bot-message"); 
const profileImage = document.createElement("img"); 
profileImage.src = isUser ? "user.png" : "bot.png"; 
profileImage.alt = isUser ? "User" : "Bot"; 
const messageContent = document.createElement("div"); 
messageContent.classList.add("message-content"); 
messageContent.textContent = message; 
messageElement.appendChild(profileImage); 
messageElement.appendChild(messageContent); 
chatMessages.appendChild(messageElement); 
chatMessages.scrollTop = chatMessages.scrollHeight; 
} 
// Bot replies 
function getBotReply(message) { 
const text = message.toLowerCase().trim(); 
  if (["hi", "hello", "hey"].includes(text)) { 
    return "Hello👋! How are you today?"; 
  } 
  if (text.includes("good morning")) return "Good morning!🌞"; 
  if (text.includes("good night")) return "Good night 🌙 Sweet dreams!"; 
  if (text.includes("bye")) return "Goodbye 👋 Take care!"; 
  if (text.includes("thank")) return "You're welcome 😊"; 
  if (text.includes("how are you")) return "I’m doing great, thanks for asking!"; 
  if (text.includes("who are you")) return "I’m your friendly chatbot assistant 🤖.";
  if (text.includes("what time is it")) return `It's currently ${new Date().toLocaleTimeString()}`;
  if (text.includes("what day is it")) return `Today is ${new Date().toLocaleDateString()}`;
  if (text.includes("can you help me")) return "Absolutely! What do you need help with?";
  if (text.includes("you are smart")) return "Thank you! I try my best 🤓.";
  if (text.includes("what can you do")) return "I can help answer your questions, chat with you, and assist with tasks! 😊";

  try { 
    if (/^[0-9+\-*/().\s]+$/.test(text)) { 
      const result = eval(text); 
      return `The answer is ${result}`; 
    } 
  } catch (err) { 
    return "That math looks tricky!"; 
  } 
 
  return "Hmm 🤷‍♂️ I’m not sure about that. But I’m learning!"; 
} 
 
// Handle send button 
sendBtn.addEventListener("click", () => { 
  const message = userInput.value.trim(); 
  if (message === "") return; 
 
  addMessage(message, true); 
  userInput.value = ""; 
 
typingIndicator.style.display = "block"; 
setTimeout(() => { 
typingIndicator.style.display = "none"; 
const reply = getBotReply(message); 
addMessage(reply, false); 
}, 1000); 
}); 
// Enter key press 
userInput.addEventListener("keypress", (e) => { 
if (e.key === "Enter") sendBtn.click(); 
});