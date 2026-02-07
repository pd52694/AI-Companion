const SIDEBAR_ID = "ai-companion-sidebar";

const createSidebar = () => {
  if (document.getElementById(SIDEBAR_ID)) {
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.id = SIDEBAR_ID;
  iframe.src = chrome.runtime.getURL("sidebar.html");
  iframe.title = "AI Companion";
  iframe.style.cssText = [
    "position: fixed",
    "top: 80px",
    "right: 24px",
    "width: 320px",
    "height: 480px",
    "border: none",
    "border-radius: 20px",
    "box-shadow: 0 16px 40px rgba(15, 23, 42, 0.24)",
    "z-index: 2147483647"
  ].join(";");

  document.body.appendChild(iframe);
};

createSidebar();

chrome.runtime.onMessage.addListener((message) => {
  if (message?.type === "TOGGLE_COMPANION") {
    const existing = document.getElementById(SIDEBAR_ID);
    if (existing) {
      existing.remove();
      return;
    }
    createSidebar();
  }
});
