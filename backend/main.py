import os
from typing import List, Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from pydantic import BaseModel, Field

from prompts import PERSONA_PROMPTS

load_dotenv()


PersonaName = Literal["anshuman", "abhimanyu", "kshitij"]


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=4000)


class ChatRequest(BaseModel):
    persona: PersonaName
    messages: List[ChatMessage] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: str


app = FastAPI(title="Persona AI Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "*").split(","),
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_client() -> Groq:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="Server is missing GROQ_API_KEY.")
    return Groq(api_key=api_key)


def build_messages(persona_prompt: str, messages: List[ChatMessage]) -> List[dict]:
    return [
        {"role": "system", "content": persona_prompt},
        *[
            {"role": message.role, "content": message.content}
            for message in messages
        ],
    ]


@app.get("/health")
def health_check() -> dict:
    return {"status": "ok"}


@app.post("/chat", response_model=ChatResponse)
def chat(payload: ChatRequest) -> ChatResponse:
    persona_prompt = PERSONA_PROMPTS.get(payload.persona)
    if not persona_prompt:
        raise HTTPException(status_code=400, detail="Unsupported persona selected.")

    if not payload.messages:
        raise HTTPException(status_code=400, detail="At least one message is required.")

    model = os.getenv("LLM_MODEL", "llama-3.1-8b-instant")

    try:
        client = get_client()
        response = client.chat.completions.create(
            model=model,
            messages=build_messages(persona_prompt, payload.messages),
        )
        reply = (response.choices[0].message.content or "").strip()
        if not reply:
            raise HTTPException(status_code=502, detail="Model returned an empty response.")
        return ChatResponse(reply=reply)
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Unable to generate a reply right now. Please try again shortly.",
        ) from exc
