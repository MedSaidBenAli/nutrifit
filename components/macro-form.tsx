"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMacroStore } from "@/lib/stores/macro-store";

type MacroPayload = {
  weight: number;
  goal: "cut" | "recomp" | "bulk";
  split: string;
  activity: number;
};

export default function MacroForm() {
  const { result, setResult } = useMacroStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit } = useForm<MacroPayload>({
    defaultValues: {
      weight: 75,
      goal: "recomp",
      split: "ppl",
      activity: 1.2,
    },
  });

  const onSubmit = async (values: MacroPayload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/macros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        throw new Error("Echec du calcul");
      }
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Impossible de calculer les macros pour le moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-[0_10px_60px_-48px_rgba(16,185,129,0.6)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
            Macro planner
          </p>
          <h3 className="text-lg font-semibold text-slate-50">
            Calcule tes macros d entrainement
          </h3>
        </div>
        <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-emerald-100">
          react-hook-form + zustand
        </span>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-4 grid gap-4 sm:grid-cols-2"
      >
        <label className="space-y-2 text-sm text-slate-200">
          <span>Poids (kg)</span>
          <Input
            type="number"
            step="0.1"
            min="40"
            max="200"
            {...register("weight", { valueAsNumber: true })}
          />
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          <span>Objectif</span>
          <select
            className="h-11 w-full rounded-xl border border-slate-800 bg-slate-950 px-3 text-sm text-slate-50 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/30"
            {...register("goal")}
          >
            <option value="recomp">Recomp</option>
            <option value="cut">Cut</option>
            <option value="bulk">Prise de masse</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          <span>Split</span>
          <select
            className="h-11 w-full rounded-xl border border-slate-800 bg-slate-950 px-3 text-sm text-slate-50 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-300/30"
            {...register("split")}
          >
            <option value="ppl">Push/Pull/Legs</option>
            <option value="ul">Upper/Lower</option>
            <option value="fb">Full Body</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-200">
          <span>Activite (1.1 repos / 1.6 chargee)</span>
          <Input
            type="number"
            step="0.05"
            min="1.1"
            max="1.6"
            {...register("activity", { valueAsNumber: true })}
          />
        </label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={loading}>
            {loading ? "Calcul en cours..." : "Calculer les macros"}
          </Button>
          {error ? (
            <span className="text-sm text-rose-300">{error}</span>
          ) : (
            <span className="text-xs text-slate-400">
              Les calculs sont egalement exposes via l API POST /api/macros.
            </span>
          )}
        </div>
      </form>
      {result && (
        <div className="mt-6 grid gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 sm:grid-cols-4">
          {[
            { label: "Calories", value: `${result.calories} kcal` },
            { label: "Proteines", value: `${result.protein} g` },
            { label: "Glucides", value: `${result.carbs} g` },
            { label: "Lipides", value: `${result.fats} g` },
          ].map((item) => (
            <div key={item.label} className="space-y-1 text-sm">
              <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">
                {item.label}
              </p>
              <p className="text-base font-semibold text-emerald-100">
                {item.value}
              </p>
            </div>
          ))}
          {result.note && (
            <p className="sm:col-span-4 text-xs text-slate-400">
              {result.note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
