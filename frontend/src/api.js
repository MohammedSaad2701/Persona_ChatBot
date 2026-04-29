import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export async function sendChatMessage(payload) {
  const response = await api.post("/chat", payload);
  return response.data;
}
