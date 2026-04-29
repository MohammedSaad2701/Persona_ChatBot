import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_BACKEND_URL ||
    "https://persona-chatbot-1-oa10.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export async function sendChatMessage(payload) {
  const response = await api.post("/chat", payload);
  return response.data;
}
