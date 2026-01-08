import { NextResponse } from "next/server";

type CoachPayload = {
  message: string;
  program?: string;
  goal?: string;
};

async function callOllama(prompt: string) {
  const model = process.env.OLLAMA_MODEL;
  const host = process.env.OLLAMA_HOST || "http://localhost:11434";
  if (!model) return null;

  try {
    const res = await fetch(`${host}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        prompt,
        stream: false,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { response?: string };
    return data.response || null;
  } catch (error) {
    console.error("Ollama coach error", error);
    return null;
  }
}

export async function POST(req: Request) {
  const payload = (await req.json()) as CoachPayload;
  if (!payload.message) {
    return NextResponse.json({ error: "Message requis" }, { status: 400 });
  }

  const prompt = `
Tu es coach sport/nutrition. Objectif: ${payload.goal || "recomp"}.
Programme: ${payload.program || "ppl"}.
Reponds en puces courtes, en francais, avec 3 recommandations concretes et 1 rappel de sécurité.
Question: ${payload.message}
`;

  const ai = await callOllama(prompt);
  if (ai) {
    return NextResponse.json({ source: "ollama", text: ai.trim() });
  }

  return NextResponse.json({
    source: "fallback",
    tips: [
      "Priorise une surcharge progressive modérée (RPE 7) et un sommeil >7h.",
      "Reste à 1-1.2g lipides/kg et 2.0-2.2g protéines/kg selon l objectif.",
      "Répartis les glucides autour des séances, hydrate-toi 30-35ml/kg.",
      "Sécurité: échauffe articulations + 2 séries légères avant les charges.",
    ],
  });
}
