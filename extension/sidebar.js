const BACKEND_URL = "http://localhost:8000";
const messageList = document.getElementById("messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const goalInput = document.getElementById("goal-input");
const graphList = document.getElementById("graph-list");
const checkinText = document.getElementById("checkin-text");
const checkinButton = document.getElementById("checkin-button");

const renderMessage = (author, text) => {
  const message = document.createElement("div");
  message.className = `message ${author === "You" ? "user" : "assistant"}`;
  message.textContent = `${author}: ${text}`;
  messageList.appendChild(message);
  messageList.scrollTop = messageList.scrollHeight;
};

const updateGraph = (items) => {
  graphList.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    graphList.appendChild(li);
  });
};

const saveGoal = async () => {
  await chrome.storage.local.set({ sessionGoal: goalInput.value });
};

const loadGoal = async () => {
  const { sessionGoal } = await chrome.storage.local.get("sessionGoal");
  goalInput.value = sessionGoal || "";
};

const fetchCheckin = async () => {
  const response = await fetch(`${BACKEND_URL}/focus/checkin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      active_url: window.location.href,
      active_title: "",
      task_goal: goalInput.value
    })
  });
  const data = await response.json();
  checkinText.textContent = data.prompt;
};

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!chatInput.value.trim()) {
    return;
  }

  renderMessage("You", chatInput.value.trim());

  const response = await fetch(`${BACKEND_URL}/companion/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: chatInput.value.trim() })
  });
  const data = await response.json();
  renderMessage("Companion", data.response);

  const graphResponse = await fetch(`${BACKEND_URL}/graph/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: chatInput.value.trim() })
  });
  const graphData = await graphResponse.json();
  updateGraph(graphData.entities);

  chatInput.value = "";
});

checkinButton.addEventListener("click", fetchCheckin);

goalInput.addEventListener("change", saveGoal);

renderMessage(
  "Companion",
  "I am tracking your session context and ready to help you stay on task."
);
loadGoal();
fetchCheckin();
updateGraph(["Goal", "Key pages", "Decisions"]);
