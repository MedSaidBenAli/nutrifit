import { NextResponse } from "next/server";

type MenuRequest = {
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  goal?: string;
};

type MenuItem = {
  meal: string;
  items: string[];
  calories: number;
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
    console.error("Ollama error", error);
    return null;
  }
}

function fallbackMenu(payload: MenuRequest): MenuItem[] {
  const calories = payload.calories || 2300;
  const protein = payload.protein || 160;
  const carbs = payload.carbs || 240;
  const fats = payload.fats || 70;

  const split = [
    {
      meal: "Petit dej",
      items: ["Porridge flocons d avoine", "Proteine whey", "Fruits rouges"],
      calories: Math.round(calories * 0.3),
    },
    {
      meal: "Dej pre training",
      items: ["Poulet riz legumes", "Huile d olive", "Yaourt grec"],
      calories: Math.round(calories * 0.35),
    },
    {
      meal: "Diner",
      items: ["Saumon ou tofu", "Patate douce", "Legumes verts"],
      calories: Math.round(calories * 0.35),
    },
  ];

  split.push({
    meal: "Macros cibles",
    items: [`Proteines ${protein} g`, `Glucides ${carbs} g`, `Lipides ${fats} g`],
    calories,
  });

  return split;
}

export async function POST(req: Request) {
  const payload = (await req.json()) as MenuRequest;
  const prompt = `Genere un menu journalier sportif en francais avec ${payload.calories || 2300} kcal, proteines ${payload.protein || 160} g, glucides ${payload.carbs || 240} g, lipides ${payload.fats || 70} g. Retourne 3 repas concis.`;

  const ollama = await callOllama(prompt);
  if (ollama) {
    return NextResponse.json({
      source: "ollama",
      text: ollama.trim(),
    });
  }

  return NextResponse.json({
    source: "fallback",
    menu: fallbackMenu(payload),
  });
}
