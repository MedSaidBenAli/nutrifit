/* eslint-disable @typescript-eslint/no-require-imports */
// Simple seed to hydrate the landing with concrete training plans and meals.
require("dotenv").config();
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@nutrifit.ai" },
    update: {},
    create: {
      email: "demo@nutrifit.ai",
      name: "Demo User",
      role: "demo",
      id: "user_demo",
    },
  });

  const programs = [
    {
      title: "Push / Pull / Legs",
      split: "PPL",
      focus: "hypertrophie",
      daysPerWeek: 6,
      volumePerDay: 15,
      rpeTarget: 7.0,
      priority: 1,
      description: "Cycle 6 jours avec accent pecs/dos, charges progressives et travail d accessoires.",
      calorieTarget: 2600,
      proteinTarget: 180,
      carbsTarget: 280,
      fatsTarget: 70,
    },
    {
      title: "Upper / Lower",
      split: "UL",
      focus: "force + hypertrophie",
      daysPerWeek: 4,
      volumePerDay: 12,
      rpeTarget: 7.5,
      priority: 2,
      description: "Bloc 4 jours mixant force et hypertrophie, progression double reps/charge.",
      calorieTarget: 2500,
      proteinTarget: 175,
      carbsTarget: 250,
      fatsTarget: 75,
    },
    {
      title: "Full Body",
      split: "FB",
      focus: "efficacite",
      daysPerWeek: 3,
      volumePerDay: 10,
      rpeTarget: 6.5,
      priority: 3,
      description: "3 seances sous 60 minutes avec supersets, ideale pour maintien et recuperation.",
      calorieTarget: 2300,
      proteinTarget: 165,
      carbsTarget: 220,
      fatsTarget: 70,
    },
  ];

  const meals = [
    {
      name: "Bowl poulet riz legumes",
      calories: 640,
      protein: 52,
      carbs: 68,
      fats: 18,
      source: "OpenFoodFacts + USDA",
      imageUrl: "https://images.unsplash.com/photo-1604908176765-59820e399d87?w=800",
    },
    {
      name: "Porridge fruits rouges",
      calories: 430,
      protein: 22,
      carbs: 60,
      fats: 12,
      source: "OpenFoodFacts",
      imageUrl: "https://images.unsplash.com/photo-1528731708534-816fe59f90cb?w=800",
    },
    {
      name: "Wrap saumon avocat",
      calories: 520,
      protein: 34,
      carbs: 45,
      fats: 22,
      source: "USDA + estimation portion",
      imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
    },
  ];

  await prisma.$transaction([
    prisma.visionJob.deleteMany(),
    prisma.meal.deleteMany(),
    prisma.program.deleteMany(),
  ]);

  await prisma.program.createMany({
    data: programs.map((p) => ({ ...p, userId: user.id })),
  });
  const mealInsert = await prisma.meal.createMany({
    data: meals.map((m) => ({ ...m, userId: user.id })),
  });

  if (mealInsert.count > 0) {
    const oneMeal = await prisma.meal.findFirst();
    if (oneMeal) {
      await prisma.visionJob.create({
        data: {
          mealId: oneMeal.id,
          source: "seed",
          calories: oneMeal.calories,
          protein: oneMeal.protein,
          carbs: oneMeal.carbs,
          fats: oneMeal.fats,
        },
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
