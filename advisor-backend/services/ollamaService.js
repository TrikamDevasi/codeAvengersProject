// ollamaService.js
// Wrapper around the local Ollama API for LLM chat completions

const OLLAMA_BASE = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
const MODEL = process.env.OLLAMA_MODEL || 'llama3';

const SYSTEM_PROMPT = `You are a knowledgeable and empathetic AI Mutual Fund Advisor.
Your role is to help Indian investors understand mutual funds and receive personalised
investment recommendations based on their risk tolerance, financial goals, and investment
horizon. Always be clear, accurate, and remind users that your advice is informational
and not a substitute for a SEBI-registered financial advisor.`;

/**
 * Send a chat conversation to Ollama and get a completion.
 * @param {Array<{role: string, content: string}>} messages
 * @returns {Promise<string>} - assistant reply text
 */
export async function chat(messages) {
  const payload = {
    model: MODEL,
    stream: false,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ],
  };

  const res = await fetch(`${OLLAMA_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Ollama error ${res.status}: ${text}`);
  }

  const data = await res.json();
  return data.message?.content ?? '';
}
