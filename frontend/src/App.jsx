import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import ChatWindow from "./components/ChatWindow";
import JobMatcher from "./components/JobMatcher";
import Footer from "./components/Footer";
import { clearChat, health, streamChat } from "./services/api";

const welcome = {
  role: "assistant",
  content: "Hey! I'm XO, Rushil's AI representative. Ask me about his projects, skills, education or experience.",
};

function createSessionId() {
  return globalThis.crypto?.randomUUID?.() ||
    `profilex-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("profilex-theme") || "dark");
  const [sessionId, setSessionId] = useState(() => localStorage.getItem("profilex-session") || createSessionId());
  const [messages, setMessages] = useState([welcome]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [backendStatus, setBackendStatus] = useState("checking");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("profilex-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("profilex-session", sessionId);
  }, [sessionId]);

  useEffect(() => {
    health()
      .then(() => setBackendStatus("online"))
      .catch(() => setBackendStatus("offline"));
  }, []);

  async function handleSend(question) {
    if (loading) return;
    setError("");
    setLoading(true);
    setMessages((current) => [
      ...current,
      { role: "user", content: question },
      { role: "assistant", content: "" },
    ]);

    let receivedToken = false;
    let streamError = "";
    try {
      await streamChat(sessionId, question, {
        onToken(content) {
          receivedToken = true;
          setMessages((current) => {
            const updated = [...current];
            updated[updated.length - 1] = {
              ...updated[updated.length - 1],
              content: updated[updated.length - 1].content + content,
            };
            return updated;
          });
        },
        onDone() {
          setLoading(false);
        },
        onError(message) {
          streamError = message;
          setError(message);
          setLoading(false);
        },
      });
      if (!receivedToken && !streamError) {
        setError("XO did not return a response. Please try again.");
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleClear() {
    setError("");
    try {
      await clearChat(sessionId);
    } catch (requestError) {
      setError(requestError.message);
    }
    setMessages([welcome]);
    setSessionId(createSessionId());
  }

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
      <main>
        <Hero />
        <About />
        <Projects />
        <ChatWindow
          messages={messages}
          loading={loading}
          error={error}
          backendStatus={backendStatus}
          onSend={handleSend}
          onClear={handleClear}
        />
        <JobMatcher />
      </main>
      <Footer />
    </div>
  );
}
