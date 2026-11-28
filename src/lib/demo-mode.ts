import type { User } from "@/types";

/**
 * Mode démo — permet de visiter la plateforme sans Supabase.
 *
 * Activation : visiter /demo (pose le cookie dx-demo=1).
 * Désactivation : bouton « Quitter » du bandeau, ou /demo/exit.
 *
 * Le cookie ne donne accès à AUCUNE donnée réelle : toutes les routes
 * API restent branchées sur la vraie base (qui répondra 401/500 en démo),
 * et les pages affichent leurs états vides. C'est une visite de l'interface,
 * pas une session.
 */

export const DEMO_COOKIE = "dx-demo";

export function hasDemoCookie(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .map((c) => c.trim())
    .includes(`${DEMO_COOKIE}=1`);
}

export function clearDemoCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0; samesite=lax`;
}

/** Pose le cookie de visite libre (7 jours). */
export function enableDemoCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${DEMO_COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 7}; samesite=lax`;
}

/**
 * Vrai si l'erreur vient d'un problème réseau (base injoignable),
 * et non d'un mauvais mot de passe.
 */
export function isNetworkError(message?: string | null): boolean {
  if (!message) return false;
  return /failed to fetch|networkerror|load failed|fetch failed|network request failed/i.test(
    message
  );
}

export const DEMO_USER: User = {
  id: "00000000-0000-0000-0000-000000000000",
  name: "Étudiant",
  initials: "ET",
  email: "etudiant@laiacademie.test",
  isAdmin: false,
  level: "Intermédiaire",
  totalProgress: 62,
  videosWatched: 18,
  totalVideos: 29,
  timeSpent: "12h30",
  certificates: 2,
  joinedAt: "2026-01-15",
  status: "active",
};
