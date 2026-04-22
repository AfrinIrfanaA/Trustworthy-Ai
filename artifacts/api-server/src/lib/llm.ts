import OpenAI from "openai";

const baseURL = process.env["AI_INTEGRATIONS_OPENAI_BASE_URL"] || "https://api.groq.com/openai/v1";
const apiKey = process.env["AI_INTEGRATIONS_OPENAI_API_KEY"] || "";
const model = process.env["LLM_MODEL"] || "llama-3.3-70b-versatile";

export const llm = new OpenAI({ baseURL, apiKey });
export const llmModel = model;

export async function chatJson<T = unknown>(
  systemPrompt: string,
  userPrompt: string,
): Promise<T> {
  const response = await llm.chat.completions.create({
    model: llmModel,
    temperature: 0.1,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });
  const content = response.choices[0]?.message?.content || "{}";
  return JSON.parse(content) as T;
}
