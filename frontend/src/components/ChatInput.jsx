import { useState } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  function submit() {
    const question = value.trim();
    if (!question || disabled) return;
    onSend(question);
    setValue("");
  }

  return (
    <form className="chat-input" onSubmit={(event) => { event.preventDefault(); submit(); }}>
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            submit();
          }
        }}
        placeholder="Ask XO about Rushil..."
        aria-label="Message XO"
        rows="2"
      />
      <button type="submit" disabled={disabled || !value.trim()} aria-label="Send message">↑</button>
    </form>
  );
}
