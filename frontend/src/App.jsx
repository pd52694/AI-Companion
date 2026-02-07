import { useMemo, useState } from "react";

const focusPrompts = [
  "What is the single outcome you want to finish in the next 25 minutes?",
  "Name one distraction you will pause until the next break.",
  "How does this task connect to your bigger goal?",
  "Write a tiny implementation intention: If X happens, I will do Y."
];

const defaultGraph = [
  {
    label: "Research",
    nodes: ["Chrome Tabs API", "Context windows", "Session boundaries"]
  },
  {
    label: "Decisions",
    nodes: [
      "Reset knowledge graph on session end",
      "Use evidence-based nudges",
      "Keep companion visible"
    ]
  }
];

export default function App() {
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      author: "Companion",
      text: "Hi! I will stay with you and keep your task context in view."
    }
  ]);
  const [sessionGoal, setSessionGoal] = useState("Launch project kickoff plan");
  const [graph, setGraph] = useState(defaultGraph);

  const suggestedPrompt = useMemo(() => {
    const index = Math.floor(Math.random() * focusPrompts.length);
    return focusPrompts[index];
  }, []);

  const handleSend = (event) => {
    event.preventDefault();
    if (!chatInput.trim()) {
      return;
    }

    const nextMessages = [
      ...messages,
      { author: "You", text: chatInput.trim() },
      {
        author: "Companion",
        text: `I captured your note about "${chatInput.trim()}" and linked it to the goal: ${sessionGoal}.`
      }
    ];

    setMessages(nextMessages);
    setGraph((prev) => [
      ...prev,
      { label: "New insight", nodes: [chatInput.trim()] }
    ]);
    setChatInput("");
  };

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">AI Companion Chrome Extension</p>
          <h1>Stay in flow, with a living task memory.</h1>
          <p className="subhead">
            A persistent companion that follows across the web, builds a live
            knowledge graph, and nudges focus with empathy.
          </p>
          <div className="hero-actions">
            <button className="primary">Start Focus Session</button>
            <button className="ghost">Preview Companion</button>
          </div>
        </div>
        <div className="hero-card">
          <h3>Session goal</h3>
          <input
            value={sessionGoal}
            onChange={(event) => setSessionGoal(event.target.value)}
            placeholder="Name the outcome you want to finish"
          />
          <p className="hint">
            This goal anchors the live knowledge graph and the focus detection
            model.
          </p>
        </div>
      </header>

      <main className="grid">
        <section className="panel">
          <div className="panel-header">
            <h2>Live Knowledge Graph</h2>
            <span className="status">Active & evolving</span>
          </div>
          <p className="panel-subtext">
            The graph refreshes every session, linking entities, decisions, and
            pages you visit.
          </p>
          <div className="graph">
            {graph.map((cluster) => (
              <div key={cluster.label} className="cluster">
                <h4>{cluster.label}</h4>
                <ul>
                  {cluster.nodes.map((node) => (
                    <li key={node}>{node}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="panel companion">
          <div className="panel-header">
            <h2>General AI Companion</h2>
            <span className="status">Always on</span>
          </div>
          <div className="chat-window">
            {messages.map((message, index) => (
              <div
                key={`${message.author}-${index}`}
                className={`chat-bubble ${
                  message.author === "You" ? "user" : "assistant"
                }`}
              >
                <strong>{message.author}</strong>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
          <form className="chat-input" onSubmit={handleSend}>
            <input
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              placeholder="Ask the companion or log a quick note..."
            />
            <button type="submit" className="primary">
              Send
            </button>
          </form>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Focus & Motivation Check-ins</h2>
            <span className="status">Evidence-based</span>
          </div>
          <div className="checkin">
            <h3>Next gentle prompt</h3>
            <p>{suggestedPrompt}</p>
            <div className="checkin-actions">
              <button className="primary">Schedule Check-in</button>
              <button className="ghost">Snooze</button>
            </div>
          </div>
          <div className="checkin-metrics">
            <div>
              <h4>Focus streak</h4>
              <p>42 minutes</p>
            </div>
            <div>
              <h4>Distraction guard</h4>
              <p>3 tabs protected</p>
            </div>
            <div>
              <h4>Re-engagements</h4>
              <p>2 successful nudges</p>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Focus Detection & Session Control</h2>
            <span className="status">Context-aware</span>
          </div>
          <p className="panel-subtext">
            The companion compares active tabs to your goal, asks when breaks are
            intentional, and can lock distracting tabs while you finish.
          </p>
          <div className="timeline">
            <div>
              <h4>09:30 AM</h4>
              <p>Opened docs in Google Drive</p>
            </div>
            <div>
              <h4>09:42 AM</h4>
              <p>Detected unrelated browsing & offered a focus reset</p>
            </div>
            <div>
              <h4>09:45 AM</h4>
              <p>Lock mode enabled for 15 minutes</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
