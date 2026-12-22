// Cloudflare Worker: guarda tu clave de Gemini y reenvía los mensajes.
// Variables necesarias (Settings > Variables and Secrets):
//   GEMINI_API_KEY (secreto) y ALLOWED_ORIGIN (texto, ej. https://tu-usuario.github.io)
// Opcional: MODEL (por defecto gemini-flash-latest; si da error prueba gemini-2.5-flash)
const SYSTEM = "Eres un asistente de IA útil, claro y amable. Responde siempre en el idioma del usuario, con respuestas directas y bien organizadas.";

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || origin !== env.ALLOWED_ORIGIN)
      return new Response("No permitido", { status: 403, headers: cors });

    let body;
    try { body = await req.json(); } catch { return new Response("JSON inválido", { status: 400, headers: cors }); }
    const msgs = Array.isArray(body.messages) ? body.messages.slice(-30) : [];
    if (!msgs.length || JSON.stringify(msgs).length > 60000)
      return new Response("Mensajes inválidos", { status: 400, headers: cors });

    const contents = msgs.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content) }],
    }));
    const model = env.MODEL || "gemini-flash-latest";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`;

    const up = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents }),
    });
    return new Response(up.body, {
      status: up.status,
      headers: { ...cors, "Content-Type": up.headers.get("Content-Type") || "text/event-stream" },
    });
  },
};
