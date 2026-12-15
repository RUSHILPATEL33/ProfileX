import React, { useState } from "react";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  async function copyResponse() {
    await navigator.clipboard?.writeText(message.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className={`message-row ${isUser ? "user" : "assistant"}`}>
      {!isUser && <div className="xo-avatar">XO</div>}
      <div className="message-bubble">
        <div className="message-author">{isUser ? "You" : "XO"}</div>
        <MarkdownRenderer content={message.content} />
        {!isUser && message.content && (
          <button className="copy-button" onClick={copyResponse}>
            {copied ? "Copied" : "Copy response"}
          </button>
        )}
      </div>
    </div>
  );
}

function MarkdownRenderer({ content }) {
  const lines = content.split("\n");
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (line.startsWith("```")) {
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      blocks.push(<pre key={`code-${index}`}><code>{code.join("\n")}</code></pre>);
    } else if (/^#{1,3}\s/.test(line)) {
      const level = line.match(/^#{1,3}/)[0].length;
      const text = line.replace(/^#{1,3}\s/, "");
      blocks.push(React.createElement(`h${level + 2}`, { key: `heading-${index}` }, renderInline(text)));
    } else if (/^[-*]\s/.test(line)) {
      const items = [];
      while (index < lines.length && /^[-*]\s/.test(lines[index])) {
        items.push(<li key={index}>{renderInline(lines[index].replace(/^[-*]\s/, ""))}</li>);
        index += 1;
      }
      blocks.push(<ul key={`list-${index}`}>{items}</ul>);
      continue;
    } else if (line.trim()) {
      blocks.push(<p key={`paragraph-${index}`}>{renderInline(line)}</p>);
    }
    index += 1;
  }

  return <div className="markdown-content">{blocks}</div>;
}

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return <a key={index} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>;
    }
    return part;
  });
}
