import { NextResponse } from "next/server";

type Payload = {
  weight: number;
  goal?: "cut" | "recomp" | "bulk";
  split?: string;
  activity?: number;
};

function computeMacros(body: Payload) {
  const weight = Number(body.weight || 0);
  if (!Number.isFinite(weight) || weight <= 0) {
    throw new Error("Poids manquant ou invalide");
  }

  const goal = body.goal || "recomp";
  const activity = Math.min(Math.max(Number(body.activity || 1.2), 1.1), 1.6);
  const maintenance = weight * 22 * activity;
  const delta = goal === "cut" ? -400 : goal === "bulk" ? 300 : 0;
  const calories = Math.max(1400, Math.round(maintenance + delta));

  const protein = Math.round(weight * (goal === "bulk" ? 2.0 : 2.2));
  const fats = Math.round((calories * 0.25) / 9);
  const carbs = Math.max(0, Math.round((calories - protein * 4 - fats * 9) / 4));

  return {
    calories,
    protein,
    carbs,
    fats,
    goal,
    note: `Split ${body.split || "ppl"} · activite ${activity.toFixed(1)}`,
  };
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as Payload;
    const macros = computeMacros(payload);
    return NextResponse.json(macros);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
