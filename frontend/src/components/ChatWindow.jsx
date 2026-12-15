import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";

export default function ChatWindow({ messages, loading, error, onSend, onClear }) {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <section className="chat-section" id="chat">
      <div className="section-heading">
        <div><span>XO · AI Representative</span><h2>Ask anything about Rushil</h2></div>
        <button className="clear-button" onClick={onClear} disabled={loading}>Clear chat</button>
      </div>
      <div className="chat-window" aria-live="polite">
        <div className="chat-status"><span></span> XO is online</div>
        <div className="messages">
          {messages.map((message, index) => <ChatMessage key={index} message={message} />)}
          {loading && <div className="typing" aria-label="XO is thinking"><i></i><i></i><i></i></div>}
          {error && <div className="error-message" role="alert">{error}</div>}
          <div ref={endRef} />
        </div>
        <SuggestedQuestions onSelect={onSend} disabled={loading} />
        <ChatInput onSend={onSend} disabled={loading} />
      </div>
    </section>
  );
}
