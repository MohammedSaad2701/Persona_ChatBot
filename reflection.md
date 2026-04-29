# Reflection

This project is designed to keep the backend simple and the frontend expressive.

## Decisions

- The backend uses a single `/chat` route with persona-based prompt selection.
- Persona prompts live in one place so the behavior can be adjusted without touching request logic.
- The frontend resets chat state on persona switch to match the required workflow cleanly.
- Suggestion chips act as fast conversation starters and reuse the same send flow as manual input.
- Error handling is surfaced in the UI instead of failing silently.

## Next Improvements

- Persist conversations locally or per persona.
- Add streaming responses for a smoother chat experience.
- Add automated tests for the API contract and persona switching logic.
