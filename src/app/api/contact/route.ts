import { buildContactEmail, validateContact } from "@/lib/contact";
import { site } from "@/data/site";

/**
 * POST /api/contact — reçoit le formulaire de devis et l'envoie par e-mail via Resend
 * (https://resend.com). Variables d'environnement (voir .env.example) :
 *   RESEND_API_KEY  (obligatoire) clé API Resend
 *   CONTACT_EMAIL   (optionnel)   destinataire, par défaut l'e-mail de site.ts
 *   RESEND_FROM     (optionnel)   expéditeur, par défaut « MP Auto Perfection <onboarding@resend.dev> »
 */

const MAX_BODY_BYTES = 20_000;

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // Refuse les envois provenant d'un autre site (le navigateur envoie toujours l'en-tête Origin).
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return json({ ok: false, error: "Origine non autorisée." }, 403);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "Demande trop volumineuse." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Requête invalide." }, 400);
  }

  const result = validateContact(body);
  if (!result.ok) {
    // Robot piégé par le honeypot : réponse « succès » pour ne pas l'aider, aucun e-mail envoyé.
    if (result.spam) return json({ ok: true });
    return json({ ok: false, error: "Certains champs sont incomplets.", fields: result.errors }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY manquante : impossible d'envoyer la demande.");
    return json({ ok: false, error: "Le service d'envoi n'est pas configuré." }, 503);
  }

  const to = process.env.CONTACT_EMAIL || site.email;
  const from = process.env.RESEND_FROM || `${site.name} <onboarding@resend.dev>`;
  const { subject, html, text } = buildContactEmail(result.data);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        text,
        ...(result.data.email ? { reply_to: result.data.email } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend a refusé l'envoi :", res.status, await res.text());
      return json({ ok: false, error: "L'envoi a échoué." }, 502);
    }
  } catch (error) {
    console.error("[contact] Erreur réseau vers Resend :", error);
    return json({ ok: false, error: "L'envoi a échoué." }, 502);
  }

  return json({ ok: true });
}
