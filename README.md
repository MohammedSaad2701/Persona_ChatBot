# Persona AI Chatbot

A full-stack persona-based chatbot with a React frontend and FastAPI backend. Users can switch between three AI personas, reset the conversation on switch, and chat through a single `/chat` API.

## Project Structure

```text
persona-ai-chatbot/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── PersonaSwitcher.jsx
│   │   │   ├── SuggestionChips.jsx
│   │   │   └── MessageBubble.jsx
│   │   ├── data/
│   │   │   └── personas.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   └── package.json
├── backend/
│   ├── main.py
│   ├── prompts.py
│   ├── requirements.txt
│   └── .env.example
├── README.md
├── prompts.md
└── reflection.md
```

## Backend Workflow

The backend uses FastAPI and handles:

- Receiving `{ persona, messages }` from the frontend
- Selecting the correct system prompt from `prompts.py`
- Calling the Groq API with `GROQ_API_KEY`
- Returning the assistant reply as JSON
- Handling validation and runtime errors safely

### API Route

- `POST /chat`
- `GET /health`

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload
```

Backend environment variables:

```env
GROQ_API_KEY=your_groq_api_key_here
LLM_MODEL=llama-3.1-8b-instant
```

Backend Python version:

```text
3.13
```

## Frontend Workflow

The React app manages:

- Active persona state
- Chat messages state
- Loading and typing indicator
- Suggestion chip click flow
- Persona switching reset behavior
- API error display

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend environment variables:

```env
VITE_BACKEND_URL=https://persona-chatbot-1-oa10.onrender.com
```

## Example Request

```json
{
  "persona": "anshuman",
  "messages": [
    {
      "role": "user",
      "content": "How should I build discipline?"
    }
  ]
}
```

## Deployment

### Backend

Deploy the FastAPI backend to Render or Railway and add:

```env
GROQ_API_KEY=your_key
LLM_MODEL=llama-3.1-8b-instant
```

### Frontend

Deploy the frontend to Vercel or Netlify and add:

```env
VITE_BACKEND_URL=https://persona-chatbot-1-oa10.onrender.com
```
