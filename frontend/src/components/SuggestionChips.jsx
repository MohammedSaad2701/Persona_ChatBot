import React from "react";

export default function SuggestionChips({ suggestions, disabled, onSelect }) {
  return (
    <div className="suggestion-row">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          className="suggestion-chip"
          onClick={() => onSelect(suggestion)}
          disabled={disabled}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
