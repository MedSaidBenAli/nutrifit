"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignInPage() {
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/",
    });
    if (res?.error) {
      setError("Echec de connexion (demo: demo@nutrifit.ai / demo)");
    } else if (res?.url) {
      window.location.href = res.url;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
            Auth
          </p>
          <h1 className="text-2xl font-semibold">Connexion NutriFit</h1>
          <p className="text-sm text-slate-400">
            Demo rapide: email <code className="text-emerald-200">demo@nutrifit.ai</code> / mot de passe{" "}
            <code className="text-emerald-200">demo</code>.
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="space-y-2 text-sm text-slate-200">
            <span>Email</span>
            <Input name="email" type="email" defaultValue="demo@nutrifit.ai" required />
          </label>
          <label className="space-y-2 text-sm text-slate-200">
            <span>Mot de passe</span>
            <Input name="password" type="password" defaultValue="demo" required />
          </label>
          <Button type="submit" className="w-full">
            Se connecter
          </Button>
          {error && <p className="text-sm text-rose-300">{error}</p>}
        </form>
        <p className="text-xs text-slate-500">
          En prod: remplace ce provider Credentials par NextAuth email/OAuth ou Supabase Auth, et stocke les sessions en
          base.
        </p>
      </div>
    </div>
  );
}
