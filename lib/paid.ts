/**
 * Interrupteur général des services payants (Google Places, Claude, Tavily, Resend, Geoapify, Stripe).
 *
 * Coupé par défaut : tant que la variable BUDDLY_PAID_APIS ne vaut pas exactement « on »,
 * aucune clé payante n'est lue, même si elle est encore présente dans Vercel. Le site reste
 * en ligne et fonctionne avec les sources gratuites (OpenStreetMap), sans IA ni paiement.
 * Personne ne peut donc consommer de crédits en appelant les API en boucle.
 */
export const PAID_APIS_ON = process.env.BUDDLY_PAID_APIS === "on";

type PaidKey =
  | "GOOGLE_MAPS_API_KEY"
  | "ANTHROPIC_API_KEY"
  | "TAVILY_API_KEY"
  | "RESEND_API_KEY"
  | "GEOAPIFY_KEY"
  | "STRIPE_SECRET_KEY";

export function paidKey(name: PaidKey): string | undefined {
  if (!PAID_APIS_ON) return undefined;
  return process.env[name]?.trim() || undefined;
}
