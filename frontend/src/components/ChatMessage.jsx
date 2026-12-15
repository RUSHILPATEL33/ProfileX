export default function ChatMessage({ message }) {
  const isUser = message.role === "user";
  return (
    <div className={`message-row ${isUser ? "user" : "assistant"}`}>
      {!isUser && <div className="xo-avatar">XO</div>}
      <div className="message-bubble">
        <div className="message-author">{isUser ? "You" : "XO"}</div>
        <p>{message.content || "…"}</p>
        {!isUser && message.content && (
          <button className="copy-button" onClick={() => navigator.clipboard?.writeText(message.content)}>
            Copy
          </button>
        )}
      </div>
    </div>
  );
}
