const BACKEND_URL = "http://localhost:8000";
const SESSION_KEY = "ai-companion-session";

const startSession = async () => {
  await fetch(`${BACKEND_URL}/session/start`, { method: "POST" });
  await chrome.storage.local.set({ [SESSION_KEY]: true });
};

const endSession = async () => {
  await fetch(`${BACKEND_URL}/session/end`, { method: "POST" });
  await chrome.storage.local.remove(SESSION_KEY);
};

const sendFocusSignal = async (tab) => {
  const { sessionGoal = "" } = await chrome.storage.local.get("sessionGoal");
  if (!sessionGoal) {
    return;
  }

  await fetch(`${BACKEND_URL}/focus/detect`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      active_url: tab.url || "",
      active_title: tab.title || "",
      task_goal: sessionGoal
    })
  });
};

chrome.action.onClicked.addListener(async (tab) => {
  const session = await chrome.storage.local.get(SESSION_KEY);
  if (session[SESSION_KEY]) {
    await endSession();
  } else {
    await startSession();
  }

  if (tab?.id) {
    await chrome.tabs.sendMessage(tab.id, { type: "TOGGLE_COMPANION" });
  }
});

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
  const tab = await chrome.tabs.get(tabId);
  await sendFocusSignal(tab);
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete") {
    await sendFocusSignal(tab);
  }
});
