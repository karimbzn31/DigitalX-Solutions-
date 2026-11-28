import { cookies } from "next/headers";
import { DEMO_COOKIE } from "@/lib/demo-mode";

/**
 * Vrai si la requête porte le cookie de démo.
 * À utiliser UNIQUEMENT en tête des routes API, pour renvoyer des données
 * fictives au lieu d'interroger la base.
 */
export async function isDemoRequest(): Promise<boolean> {
  try {
    const store = await cookies();
    return store.get(DEMO_COOKIE)?.value === "1";
  } catch {
    return false;
  }
}
