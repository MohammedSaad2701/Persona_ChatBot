import React, { useState } from "react";
import { sendChatMessage } from "./api";
import ChatWindow from "./components/ChatWindow";
import PersonaSwitcher from "./components/PersonaSwitcher";
import SuggestionChips from "./components/SuggestionChips";
import { defaultPersonaId, personas } from "./data/personas";
import "./App.css";

const personaList = Object.values(personas);

export default function App() {
  const [activePersona, setActivePersona] = useState(defaultPersonaId);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentPersona = personas[activePersona];

  const submitMessage = async (rawMessage) => {
    const content = rawMessage.trim();
    if (!content || loading) {
      return;
    }

    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const data = await sendChatMessage({
        persona: activePersona,
        messages: nextMessages,
      });

      setMessages((previousMessages) => [
        ...previousMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (requestError) {
      const apiMessage =
        requestError.response?.data?.detail ||
        "The assistant could not respond. Check your backend and try again.";
      setError(apiMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePersonaChange = (personaId) => {
    setActivePersona(personaId);
    setMessages([]);
    setInput("");
    setError("");
    setLoading(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await submitMessage(input);
  };

  return (
    <main className="app-shell">
      <section className="chat-card">
        <header className="top-bar">
          <div>
            <p className="eyebrow">Persona-Based AI Chatbot</p>
            <h1>Choose a voice, then have a focused conversation.</h1>
          </div>
          <div
            className="active-persona-label"
            style={{ "--persona-accent": currentPersona.accent }}
          >
            <span>Active persona</span>
            <strong>{currentPersona.name}</strong>
          </div>
        </header>

        <PersonaSwitcher
          personas={personaList}
          activePersona={activePersona}
          onChange={handlePersonaChange}
        />

        <SuggestionChips
          suggestions={currentPersona.suggestions}
          disabled={loading}
          onSelect={submitMessage}
        />

        <ChatWindow
          messages={messages}
          loading={loading}
          persona={currentPersona}
        />

        <form className="composer" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="chat-input">
            Ask your question
          </label>
          <textarea
            id="chat-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={`Ask ${currentPersona.name} something thoughtful...`}
            rows={3}
            disabled={loading}
          />
          <div className="composer-footer">
            <p className="helper-copy">
              Switch personas anytime to reset the chat and start fresh.
            </p>
            <button type="submit" disabled={loading || !input.trim()}>
              {loading ? "Thinking..." : "Send"}
            </button>
          </div>
        </form>

        {error ? (
          <div className="error-banner" role="alert">
            {error}
          </div>
        ) : null}
      </section>
    </main>
  );
}
