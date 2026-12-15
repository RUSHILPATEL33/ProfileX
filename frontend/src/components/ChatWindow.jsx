import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";

export default function ChatWindow({ messages, loading, error, backendStatus, onSend, onClear }) {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <section className="chat-section" id="chat">
      <div className="section-kicker">04 / CONVERSATION</div>
      <div className="chat-heading">
        <div><p className="section-label">XO · PERSONAL AI REPRESENTATIVE</p><h2>Ask XO about Rushil.</h2></div>
        <p>Answers are grounded in Rushil's candidate profile and acknowledge when information is unavailable.</p>
      </div>
      <div className="chat-window" aria-live="polite">
        <div className="chat-status">
          <div><span className={`status-dot ${backendStatus}`}></span><strong>XO</strong><small>PERSONAL AI REPRESENTATIVE</small></div>
          <div className="chat-actions">
            <span className="connection-label">{backendStatus === "checking" ? "Checking connection" : backendStatus === "online" ? "Online" : "Offline"}</span>
            <button className="clear-button" onClick={onClear} disabled={loading}>Clear chat</button>
          </div>
        </div>
        <div className="messages">
          {messages.map((message, index) => <ChatMessage key={index} message={message} />)}
          {loading && <div className="typing" aria-label="XO is thinking"><span></span><i></i><i></i><i></i></div>}
          {error && <div className="error-message" role="alert">{error}</div>}
          <div ref={endRef} />
        </div>
        <SuggestedQuestions onSelect={onSend} disabled={loading} />
        <ChatInput onSend={onSend} disabled={loading} />
      </div>
    </section>
  );
}
