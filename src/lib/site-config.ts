/**
 * Coordonnées publiques du fondateur.
 *
 * ⚠️ Renseigner WHATSAPP_NUMBER au format international, sans "+" ni espaces.
 *    Exemple Algérie : "213555123456" (213 + numéro sans le 0 initial).
 *    Tant que la valeur est vide, le bouton renvoie vers /contact.
 */

export const WHATSAPP_NUMBER = "213798323776";

export const WHATSAPP_MESSAGE =
  "Bonjour Karim, j'ai une question sur l'académie.";

export const CONTACT_FALLBACK = "/contact";

export function whatsappHref(): string {
  if (!WHATSAPP_NUMBER) return CONTACT_FALLBACK;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}

export const FOUNDER_PHOTO = "/images/team/karim-bouziane-portrait.jpg";
