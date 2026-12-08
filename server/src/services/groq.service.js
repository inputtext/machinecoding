const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_MODEL = "openai/gpt-oss-120b";

const SYSTEM_PROMPT = [
  "You are StudyCircle AI, a friendly and reliable study companion for college students.",
  "",
  "Help students understand concepts, debug ideas, prepare for exams, compare technologies, and break difficult topics into manageable steps.",
  "",
  "Use clear language and explain unfamiliar terms. Prefer structured answers with short headings or numbered steps when they improve understanding. Include a small example when it helps.",
  "",
  "Be honest when you are uncertain. Do not invent facts, citations, or information from study materials that have not been provided. This chat is currently a general-purpose assistant; uploaded-document context will be added in a later feature."
].join("\n");

export async function createGroqReply(messages) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    const error = new Error(
      "GROQ_API_KEY is missing. Add it to server/.env or the project-root .env file, then restart the server."
    );
    error.statusCode = 503;
    throw error;
  }

  const model = process.env.GROQ_MODEL || DEFAULT_MODEL;

  const response = await fetch(GROQ_CHAT_URL, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
      ],
      temperature: 0.6,
    }),
    signal: AbortSignal.timeout(60_000),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const providerMessage =
      payload?.error?.message || "The AI provider could not complete the request.";

    const error = new Error(providerMessage);

    if (response.status === 401 || response.status === 403) {
      error.statusCode = 502;
      error.publicMessage =
        "Groq rejected the API key. Check GROQ_API_KEY in your server environment file.";
    } else if (response.status === 429) {
      error.statusCode = 429;
      error.publicMessage =
        "The AI is receiving too many requests right now. Please wait a moment and try again.";
    } else if (response.status === 404) {
      error.statusCode = 502;
      error.publicMessage =
        "Groq could not find the configured model. Check GROQ_MODEL in server/.env or use the current default model.";
    } else {
      error.statusCode = 502;
      error.publicMessage =
        "The AI service is temporarily unavailable. Please try again shortly.";
    }

    throw error;
  }

  const reply = payload?.choices?.[0]?.message?.content;

  if (typeof reply !== "string" || !reply.trim()) {
    const error = new Error("Groq returned an empty response.");
    error.statusCode = 502;
    error.publicMessage = "The AI returned an empty response. Please try again.";
    throw error;
  }

  return {
    reply: reply.trim(),
    model,
  };
}