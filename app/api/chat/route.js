import { ChatGroq } from "@langchain/groq";
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";

const SYSTEM_PROMPT =
  "You are a helpful, friendly general-purpose AI assistant. Answer clearly and accurately on any topic. " +
  "Keep answers concise unless asked for detail. Use Markdown (lists, bold, code blocks) when it helps. " +
  "If you are unsure, say so instead of guessing.";

export async function POST(req) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return Response.json({ error: "GROQ_API_KEY is not set on the server." }, { status: 500 });
    }
    const { messages } = await req.json();

    const model = new ChatGroq({
      apiKey: process.env.GROQ_API_KEY,
      model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
      temperature: 0.7,
    });

    const history = [
      new SystemMessage(SYSTEM_PROMPT),
      ...messages.map((m) => (m.role === "user" ? new HumanMessage(m.content) : new AIMessage(m.content))),
    ];

    const stream = await model.stream(history);
    const encoder = new TextEncoder();

    const body = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            controller.enqueue(encoder.encode(String(chunk.content ?? "")));
          }
          controller.close();
        } catch (e) {
          controller.error(e);
        }
      },
    });

    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  } catch (err) {
    return Response.json({ error: err.message || "Something went wrong." }, { status: 500 });
  }
}
