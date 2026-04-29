import React from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages, loading, persona }) {
  if (messages.length === 0) {
    return (
      <section className="chat-window empty">
        <div className="empty-state">
          <span className="empty-badge">Active persona</span>
          <h2>{persona.name}</h2>
          <p>{persona.description}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="chat-window">
      {messages.map((message, index) => (
        <MessageBubble
          key={`${message.role}-${index}-${message.content.slice(0, 16)}`}
          message={message}
          persona={persona}
        />
      ))}
      {loading ? (
        <div className="typing-indicator" aria-live="polite">
          <span />
          <span />
          <span />
        </div>
      ) : null}
    </section>
  );
}
