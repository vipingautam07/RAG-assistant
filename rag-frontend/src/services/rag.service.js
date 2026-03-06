import API from "./api.js";

export async function askQuestion(question) {
  const res = await API.post("/rag/chat", {
    question
  });

  return res.data;
}