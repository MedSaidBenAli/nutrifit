import { NextResponse } from "next/server";

type PlanningPayload = {
  split?: "ppl" | "ul" | "fb";
  focus?: "force" | "hypertrophie" | "recomp";
  days?: number;
};

type Session = {
  title: string;
  focus: string;
  exercises: string[];
  rpe: number;
  volume: string;
};

function buildPlan(payload: PlanningPayload): Session[] {
  const split = payload.split || "ppl";
  const focus = payload.focus || "hypertrophie";
  const days = payload.days || (split === "fb" ? 3 : split === "ul" ? 4 : 6);

  if (split === "fb") {
    return [
      {
        title: "Full Body A",
        focus,
        exercises: ["Squat 3x8", "Bench 3x8", "Row 3x10", "Overhead press 3x10"],
        rpe: 6.5,
        volume: "9-12 sets",
      },
      {
        title: "Full Body B",
        focus,
        exercises: ["Deadlift 3x5", "Pull ups 4x8", "Lunges 3x10", "Face pulls 3x15"],
        rpe: 7.0,
        volume: "9-12 sets",
      },
      {
        title: "Full Body C",
        focus,
        exercises: ["Front squat 3x8", "Incline bench 3x10", "Chest supported row 3x12", "Curls + triceps 3x12"],
        rpe: 7.0,
        volume: "9-12 sets",
      },
    ].slice(0, days);
  }

  if (split === "ul") {
    return [
      {
        title: "Upper 1",
        focus,
        exercises: ["Bench 4x6", "Row 4x8", "Overhead press 3x10", "Pull ups 4x8", "Laterals 3x15"],
        rpe: 7.5,
        volume: "14-18 sets",
      },
      {
        title: "Lower 1",
        focus,
        exercises: ["Back squat 4x6", "RDL 3x8", "Walking lunges 3x12", "Calves 4x12"],
        rpe: 7.0,
        volume: "12-16 sets",
      },
      {
        title: "Upper 2",
        focus,
        exercises: ["Incline bench 4x8", "Chest supported row 4x10", "Dips 3x10", "Face pulls 3x15"],
        rpe: 7.0,
        volume: "13-16 sets",
      },
      {
        title: "Lower 2",
        focus,
        exercises: ["Front squat 4x6", "Hip thrust 3x10", "Leg curl 4x12", "Abs 4x15"],
        rpe: 7.0,
        volume: "13-16 sets",
      },
    ].slice(0, days);
  }

  return [
    {
      title: "Push",
      focus,
      exercises: ["Bench 4x8", "OHP 3x10", "Dips 3x10", "Laterals 4x15", "Triceps 3x12"],
      rpe: 7.0,
      volume: "16-20 sets",
    },
    {
      title: "Pull",
      focus,
      exercises: ["Deadlift 3x5", "Pull ups 4x8", "Row 4x10", "Face pulls 3x15", "Curls 3x12"],
      rpe: 7.0,
      volume: "16-18 sets",
    },
    {
      title: "Legs",
      focus,
      exercises: ["Back squat 4x6", "RDL 3x8", "Leg press 3x12", "Leg curl 3x12", "Calves 4x12"],
      rpe: 7.0,
      volume: "16-20 sets",
    },
  ].slice(0, Math.min(days, 6));
}

export async function POST(req: Request) {
  try {
    const payload = (await req.json()) as PlanningPayload;
    const sessions = buildPlan(payload);
    return NextResponse.json({ split: payload.split || "ppl", sessions });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Echec du planning" },
      { status: 500 },
    );
  }
}
