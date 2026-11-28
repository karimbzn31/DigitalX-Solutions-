"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { NebulaButton } from "@/components/shared/NebulaButton";
import { useTranslation } from "@/lib/useTranslation";
import { useAppStore } from "@/store/useAppStore";
import { DEMO_USER, hasDemoCookie, enableDemoCookie } from "@/lib/demo-mode";

export default function RegisterPage() {
  const { t, isAr } = useTranslation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) return;

    // Mode démo : on ne crée aucun compte, on ouvre directement l'espace étudiant.
    if (hasDemoCookie()) {
      useAppStore.getState().setUser(DEMO_USER);
      window.location.href = "/dashboard";
      return;
    }

    setLoading(true);

    const initials = name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

    let res: Response;
    try {
      res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, initials }),
      });
    } catch {
      // Base injoignable → visite libre plutôt qu'un blocage.
      enableDemoCookie();
      useAppStore.getState().setUser(DEMO_USER);
      window.location.href = "/dashboard";
      return;
    }

    if (!res.ok && res.status >= 500) {
      // Supabase est en erreur : on n'insiste pas, on ouvre la visite libre.
      enableDemoCookie();
      useAppStore.getState().setUser(DEMO_USER);
      window.location.href = "/dashboard";
      return;
    }

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Erreur lors de l'inscription");
      setLoading(false);
      return;
    }

    // Auto-login after registration
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    if (signInError) {
      setError("Compte créé mais connexion automatique échouée. Connecte-toi manuellement.");
      setLoading(false);
      return;
    }

    window.location.href = "/validation";
  };

  return (
    <div className="nebula-card p-8 rounded-[0.75rem]">
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl font-bold text-star-white mb-2">Créer un compte</h1>
        <p className="text-sm text-mist">Rejoignez DigitalXSolutions Academy</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {error && (
          <div className="p-3 rounded-lg bg-rose/10 border border-rose/20 text-sm text-rose">
            {error}
          </div>
        )}
        <div className="space-y-2">
          <label className="text-sm text-mist">{t("register.nom")}</label>
          <input
            type="text"
            placeholder="Votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-void border border-white/10 text-star-white text-sm placeholder:text-mist/40 focus:outline-none focus:border-violet transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-mist">{t("register.email")}</label>
          <input
            type="email"
            placeholder="vous@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-void border border-white/10 text-star-white text-sm placeholder:text-mist/40 focus:outline-none focus:border-violet transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-mist">{t("register.password")}</label>
          <input
            type="password"
            placeholder="Minimum 8 caractères"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-void border border-white/10 text-star-white text-sm placeholder:text-mist/40 focus:outline-none focus:border-violet transition-colors"
          />
        </div>
        <NebulaButton className="w-full py-2.5" disabled={loading}>
          {loading ? "Inscription..." : "Créer mon compte"}
        </NebulaButton>
      </form>

      <p className="text-center text-sm text-mist mt-6">
        {t("register.dejaCompte")}{" "}
        <Link href="/login" className="text-violet hover:underline">
          {t("register.connecter")}
        </Link>
      </p>
    </div>
  );
}
