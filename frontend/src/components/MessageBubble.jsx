import React from "react";

export default function MessageBubble({ message, persona }) {
  const isAssistant = message.role === "assistant";

  return (
    <article
      className={`message-bubble ${isAssistant ? "assistant" : "user"}`}
      style={{
        "--persona-accent": persona.accent,
      }}
    >
      <p>{message.content}</p>
    </article>
  );
}
