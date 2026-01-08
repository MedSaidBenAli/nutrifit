import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

type IngestPayload = {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  imageUrl?: string;
  source?: string;
};

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = (await req.json()) as Partial<IngestPayload>;
    if (
      !body.name ||
      body.calories === undefined ||
      body.protein === undefined ||
      body.carbs === undefined ||
      body.fats === undefined
    ) {
      return NextResponse.json(
        { error: "Champs requis: name, calories, protein, carbs, fats" },
        { status: 400 },
      );
    }

    const meal = await prisma.meal.create({
      data: {
        name: body.name,
        calories: Number(body.calories),
        protein: Number(body.protein),
        carbs: Number(body.carbs),
        fats: Number(body.fats),
        imageUrl: body.imageUrl,
        source: body.source || "manual-upload",
        userId: session?.user?.id,
      },
    });

    return NextResponse.json({ meal });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Echec de l ingestion" },
      { status: 500 },
    );
  }
}
