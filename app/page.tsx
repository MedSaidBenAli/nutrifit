import Image from "next/image";
import MacroForm from "@/components/macro-form";
import prisma from "@/lib/prisma";

const fallbackPrograms = [
  {
    id: 1,
    title: "Push / Pull / Legs",
    split: "PPL",
    focus: "hypertrophie",
    daysPerWeek: 6,
    volumePerDay: 15,
    rpeTarget: 7,
    priority: 1,
    description: "Cycle 6 jours avec accent pecs/dos, charges progressives et travail d accessoires.",
    calorieTarget: 2600,
    proteinTarget: 180,
    carbsTarget: 280,
    fatsTarget: 70,
  },
];

const fallbackMeals = [
  {
    id: 1,
    name: "Bowl poulet riz legumes",
    calories: 640,
    protein: 52,
    carbs: 68,
    fats: 18,
    source: "OpenFoodFacts + USDA",
    imageUrl: "https://images.unsplash.com/photo-1604908176765-59820e399d87?w=800",
  },
];

const modules = [
  {
    title: "Vision alimentaire",
    stack: "YOLOv8 / Food101",
    desc: "Detecte aliments, portionne, associe macros (OpenFoodFacts/USDA).",
  },
  {
    title: "OCR menus et etiquettes",
    stack: "Tesseract.js",
    desc: "Extraction texte en local pour scanner menus ou packaging.",
  },
  {
    title: "Analyse nutrition texte",
    stack: "spaCy / OpenFoodFacts",
    desc: "Comprend les descriptions de repas et retourne un profil macro.",
  },
  {
    title: "Generation de menus",
    stack: "GPT4All / Ollama",
    desc: "Propose des plans journaliers coherents avec les macros cibles.",
  },
  {
    title: "Planning entrainement",
    stack: "LangChain + heuristiques",
    desc: "Calcule volume, RPE, progression et repose sur l historique.",
  },
  {
    title: "Chat coach",
    stack: "Open WebUI + LLM local",
    desc: "Chatbot connecte aux donnees perso et aux templates d entrainement.",
  },
];

const pipelineSteps = [
  {
    title: "Ingestion",
    detail:
      "Upload photo, texte ou scan OCR -> stockage objet + file d evenements.",
    tools: "Next.js API routes / Tesseract.js / file storage",
    api: "POST /api/ingest",
  },
  {
    title: "Enrichissement",
    detail:
      "Vision (YOLOv8) + NLP (spaCy) -> macros + labels allergenes + score qualite.",
    tools: "Python worker / OpenFoodFacts / USDA",
    api: "worker webhook -> DB",
  },
  {
    title: "Coaching",
    detail:
      "LLM local pour menus, LangChain pour planning, synchronisation base Prisma.",
    tools: "Ollama / LangChain / PostgreSQL ou SQLite",
    api: "POST /api/menus / POST /api/planning",
  },
];

export default async function Home() {
  const [programs, meals] = await Promise.all([
    prisma.program.findMany({ orderBy: { priority: "asc" } }),
    prisma.meal.findMany({ orderBy: { calories: "desc" }, take: 3 }),
  ]);

  const programList = programs.length ? programs : fallbackPrograms;
  const mealsList = meals.length ? meals : fallbackMeals;
  const topProgram = programList[0];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.18),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(94,234,212,0.14),transparent_28%),radial-gradient(circle_at_50%_90%,rgba(94,234,212,0.12),transparent_26%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-20 pt-12 md:px-10 lg:pt-16">
        <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-lg font-bold text-emerald-200 shadow-[0_0_0_1px_rgba(16,185,129,0.3)]">
              NF
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-emerald-200">
                NutriFit
              </p>
              <p className="text-sm text-slate-300">
                Sport / Nutrition / IA open source
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-100">
              Next.js 14
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1">
              Tailwind + shadcn/ui ready
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1">
              Prisma / PostgreSQL ou SQLite
            </span>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
              100% open source / Vision / NLP / OCR / Planning
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
                NutriFit, la plateforme IA qui assemble nutrition et entrainement
                en un cockpit unique.
              </h1>
              <p className="max-w-3xl text-lg text-slate-300">
                Analyse photo des repas, OCR de menus, calcul automatique des macros,
                generation de menus personnalises et plans d&apos;entrainement
                (push/pull/legs, upper/lower, full body) en quelques secondes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-300"
                href="#ai-stack"
              >
                Voir les modules IA
              </a>
              <a
                className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-50 transition hover:border-emerald-300/50 hover:text-emerald-100"
                href="#programmes"
              >
                Plans d&apos;entrainement
              </a>
              <a
                className="rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-50 transition hover:border-emerald-300/50 hover:text-emerald-100"
                href="#pipeline"
              >
                Pipeline produit
              </a>
            </div>
            <div className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-[0_10px_80px_-40px_rgba(16,185,129,0.6)] sm:grid-cols-3">
              {[
                { label: "Reconnaissance repas", value: "YOLOv8 + Food101" },
                { label: "Donnees nutrition", value: "OpenFoodFacts + USDA" },
                { label: "LLM local", value: "Ollama + Mistral" },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                    {item.label}
                  </p>
                  <p className="text-base font-semibold text-emerald-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-emerald-100">
                Tableau de bord NutriFit
              </p>
              <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs text-emerald-100">
                Donnees Prisma
              </span>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
              <p className="text-sm text-slate-300">Session du jour</p>
              <h3 className="mt-2 text-2xl font-semibold text-emerald-100">
                {topProgram?.title || "Programme"}
              </h3>
              <p className="text-sm text-slate-400">
                Split {topProgram?.split} / {topProgram?.focus} /{" "}
                {topProgram?.daysPerWeek} jours
              </p>
              <div className="mt-4 grid gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                {[
                  "Bench 4x8",
                  "Row 4x10",
                  "Laterals 4x15",
                  "Triceps 3x12",
                ].map((movement) => (
                  <div
                    key={movement}
                    className="flex items-center justify-between rounded-lg bg-slate-950/60 px-3 py-2 text-sm text-slate-200"
                  >
                    <span>{movement}</span>
                    <span className="text-emerald-300">Prevus</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-200">Apport cible</span>
                  <span className="text-emerald-200">
                    {topProgram?.calorieTarget || 2300} kcal
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {[
                    { label: "Proteines", value: topProgram?.proteinTarget || 160 },
                    { label: "Glucides", value: topProgram?.carbsTarget || 220 },
                    { label: "Lipides", value: topProgram?.fatsTarget || 70 },
                  ].map((macro) => (
                    <div
                      key={macro.label}
                      className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-center text-slate-200"
                    >
                      <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
                        {macro.label}
                      </p>
                      <p className="mt-1 font-semibold text-emerald-100">
                        {macro.value} g
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Alimente par Prisma (SQLite par defaut). Extensible PostgreSQL ou Supabase.
            </p>
          </div>
        </section>

        <MacroForm />

        <section
          id="programmes"
          className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-[0_10px_60px_-48px_rgba(16,185,129,0.6)] lg:grid-cols-3"
        >
          <div className="space-y-3 lg:col-span-1">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
              Entrainement
            </p>
            <h2 className="text-2xl font-semibold">Protocoles structures</h2>
            <p className="text-sm text-slate-300">
              Donnees hydratees via Prisma. Chaque plan expose split, volume, RPE et macros cible.
            </p>
          </div>
          <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
            {programList.map((plan) => (
              <div
                key={plan.id}
                className="flex h-full flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-emerald-100">
                    {plan.title}
                  </h3>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-emerald-100">
                    pret
                  </span>
                </div>
                <p className="text-sm text-slate-300">{plan.description}</p>
                <ul className="space-y-2 text-sm text-slate-200">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>
                      {plan.daysPerWeek} jours / split {plan.split} / RPE{" "}
                      {plan.rpeTarget ?? 7}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>
                      Volume {plan.volumePerDay || 12} series / focus {plan.focus}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>
                      Macros cible: {plan.calorieTarget || 2300} kcal /{" "}
                      {plan.proteinTarget || 160}p / {plan.carbsTarget || 220}c /{" "}
                      {plan.fatsTarget || 70}f
                    </span>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="meals"
          className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8"
        >
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
              Repas ingestes
            </p>
            <h2 className="text-2xl font-semibold">
              Meals stockes via Prisma apres upload/API
            </h2>
            <p className="text-sm text-slate-300">
              Extrait depuis la base SQLite (ou PostgreSQL) via Prisma.
              Ajoute un repas avec POST /api/ingest pour les voir ici.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {mealsList.map((meal) => (
              <div
                key={meal.id}
                className="rounded-2xl border border-slate-800 bg-slate-950/70 overflow-hidden"
              >
                {meal.imageUrl ? (
                  <div className="relative h-36 w-full">
                    <Image
                      src={meal.imageUrl}
                      alt={meal.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className="h-36 w-full bg-slate-900" />
                )}
                <div className="space-y-2 p-4">
                  <p className="text-sm font-semibold text-emerald-100">
                    {meal.name}
                  </p>
                  <p className="text-xs text-slate-400">{meal.source}</p>
                  <div className="grid grid-cols-4 gap-2 text-[11px] text-slate-200">
                    <span>{meal.calories} kcal</span>
                    <span>{meal.protein}p</span>
                    <span>{meal.carbs}c</span>
                    <span>{meal.fats}f</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="ai-stack"
          className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 lg:grid-cols-3"
        >
          <div className="space-y-3 lg:col-span-1">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
              Modules IA
            </p>
            <h2 className="text-2xl font-semibold">
              Pipelines prets a cabler dans Next.js
            </h2>
            <p className="text-sm text-slate-300">
              Connecte Ollama, YOLOv8, Tesseract.js et LangChain via routes API ou workers.
            </p>
            <p className="text-xs text-slate-400">
              Menu IA: POST /api/menus / Planning: POST /api/planning / Macros: POST /api/macros.
            </p>
          </div>
          <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
            {modules.map((module) => (
              <div
                key={module.title}
                className="flex h-full flex-col gap-2 rounded-2xl border border-slate-800 bg-slate-950/60 p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-emerald-100">
                    {module.title}
                  </h3>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-slate-200">
                    open source
                  </span>
                </div>
                <p className="text-sm text-emerald-200">{module.stack}</p>
                <p className="text-sm text-slate-300">{module.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="pipeline"
          className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-8"
        >
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
              Pipeline produit
            </p>
            <h2 className="text-2xl font-semibold">
              Comment NutriFit orchestre donnees, IA et interface
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {pipelineSteps.map((step, index) => (
              <div
                key={step.title}
                className="flex h-full flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-emerald-100">
                    {`Etape ${index + 1}`}
                  </p>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-emerald-100">
                    scalable
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-50">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300">{step.detail}</p>
                <p className="text-xs text-slate-400">{step.tools}</p>
                <p className="text-[11px] text-emerald-200">{step.api}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-200">
            {[
              "NextAuth.js",
              "Supabase (optionnel)",
              "Chart.js",
              "Zustand",
              "react-hook-form",
              "shadcn/ui",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1"
              >
                {pill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
