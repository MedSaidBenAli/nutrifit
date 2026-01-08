import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

type VisionPayload = {
  imageUrl?: string;
  base64?: string;
  text?: string;
  userEmail?: string;
  detections?: Array<{
    label: string;
    bbox: [number, number, number, number];
    confidence?: number;
    calories?: number;
    protein?: number;
    carbs?: number;
    fats?: number;
  }>;
};

function heuristicMacros(text?: string) {
  const hint = text?.toLowerCase() || "";
  if (hint.includes("poulet") || hint.includes("chicken")) {
    return { calories: 620, protein: 50, carbs: 60, fats: 18, mealName: "Bol poulet riz" };
  }
  if (hint.includes("porridge") || hint.includes("avoine")) {
    return { calories: 430, protein: 22, carbs: 60, fats: 12, mealName: "Porridge fruits" };
  }
  return { calories: 500, protein: 30, carbs: 55, fats: 15, mealName: "Repas detecte" };
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const payload = (await req.json()) as VisionPayload;
    if (!payload.imageUrl && !payload.base64 && !payload.text) {
      return NextResponse.json(
        { error: "Fournir imageUrl/base64 ou text OCR" },
        { status: 400 },
      );
    }

    const user =
      session?.user?.email && (await prisma.user.findUnique({ where: { email: session.user.email } })) ||
      (payload.userEmail &&
        (await prisma.user.findUnique({ where: { email: payload.userEmail } })));

    const estimate = heuristicMacros(payload.text);
    const detections = payload.detections || [];

    const meal = await prisma.meal.create({
      data: {
        name: estimate.mealName,
        calories: estimate.calories,
        protein: estimate.protein,
        carbs: estimate.carbs,
        fats: estimate.fats,
        source: payload.text ? "tesseract-stub" : "yolov8-stub",
        imageUrl: payload.imageUrl,
        userId: user?.id,
      },
    });

    const job = await prisma.visionJob.create({
      data: {
        kind: payload.text ? "tesseract" : "yolov8",
        status: "completed",
        source: payload.text ? "text" : "image",
        imageUrl: payload.imageUrl,
        textInput: payload.text,
        boundingBoxes: detections.length ? JSON.stringify(detections) : undefined,
        calories: estimate.calories,
        protein: estimate.protein,
        carbs: estimate.carbs,
        fats: estimate.fats,
        mealId: meal.id,
      },
    });

    return NextResponse.json({ meal, job });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Echec du traitement vision/OCR" },
      { status: 500 },
    );
  }
}
