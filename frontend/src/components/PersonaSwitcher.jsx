import React from "react";

export default function PersonaSwitcher({
  personas,
  activePersona,
  onChange,
}) {
  return (
    <div className="persona-switcher" role="tablist" aria-label="Persona selector">
      {personas.map((persona) => {
        const isActive = persona.id === activePersona;

        return (
          <button
            key={persona.id}
            type="button"
            className={`persona-pill ${isActive ? "active" : ""}`}
            onClick={() => onChange(persona.id)}
            style={{
              "--persona-accent": persona.accent,
            }}
            aria-pressed={isActive}
          >
            <span>{persona.name}</span>
            <small>{persona.title}</small>
          </button>
        );
      })}
    </div>
  );
}
