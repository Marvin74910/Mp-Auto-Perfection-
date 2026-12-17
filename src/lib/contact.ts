/**
 * Validation et mise en forme des demandes envoyées par le formulaire de devis.
 * Utilisé côté serveur par `src/app/api/contact/route.ts`.
 */
import { quoteServices, site, type QuoteServiceId } from "@/data/site";

/** Nom du champ piège (honeypot) : invisible pour les humains, rempli par les robots. */
export const HONEYPOT_FIELD = "site_web";

/** Champs optionnels de précision (mobilier / véhicule) et leur libellé dans l'e-mail. */
export const detailFields = {
  vehicule: "Véhicule",
  canape_places: "Canapé / fauteuil — nombre de places",
  canape_tissu: "Canapé — type de tissu",
  matelas_taille: "Matelas — dimensions",
  matelas_quantite: "Matelas — quantité",
  tapis_dimensions: "Tapis — dimensions",
  tapis_quantite: "Tapis — quantité",
  chaises_quantite: "Chaises — quantité",
} as const;

export type DetailField = keyof typeof detailFields;

export type ContactRequest = {
  service: QuoteServiceId;
  services: QuoteServiceId[];
  nom: string;
  telephone: string;
  email: string;
  ville: string;
  message: string;
  details: Partial<Record<DetailField, string>>;
};

export type ValidationResult =
  | { ok: true; data: ContactRequest }
  | { ok: false; spam: true }
  | { ok: false; spam: false; errors: Record<string, string> };

const serviceIds = new Set<string>(quoteServices.map((s) => s.id));
const isServiceId = (v: unknown): v is QuoteServiceId => typeof v === "string" && serviceIds.has(v);

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
const cleanMultiline = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim().slice(0, max) : "";

const PHONE_RE = /^\+?[0-9 .()-]{10,20}$/;
const EMAIL_RE = /^[^\s@<>()[\]",;:]+@[^\s@<>()[\]",;:]+\.[a-z]{2,}$/i;

/** Vérifie la requête reçue. Ne fait jamais confiance au navigateur. */
export function validateContact(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, spam: false, errors: { form: "Requête invalide." } };
  }
  const b = body as Record<string, unknown>;

  // Honeypot rempli → robot : on fait semblant d'accepter, sans rien envoyer.
  if (clean(b[HONEYPOT_FIELD], 200) !== "") return { ok: false, spam: true };

  const errors: Record<string, string> = {};
  const service = b.service;
  if (!isServiceId(service)) errors.service = "Choisissez une prestation.";

  const services = Array.isArray(b.services) ? b.services.filter(isServiceId) : [];
  if (service === "plusieurs" && services.length === 0) errors.services = "Cochez au moins une prestation.";

  const nom = clean(b.nom, 100);
  if (nom.length < 2) errors.nom = "Indiquez votre nom.";

  const telephone = clean(b.telephone, 25);
  if (!PHONE_RE.test(telephone) || telephone.replace(/\D/g, "").length < 10) {
    errors.telephone = "Indiquez un numéro de téléphone valide.";
  }

  const email = clean(b.email, 200);
  if (email && !EMAIL_RE.test(email)) errors.email = "L'adresse e-mail n'est pas valide.";

  const ville = clean(b.ville, 120);
  if (ville.length < 2) errors.ville = "Indiquez votre ville ou code postal.";

  if (b.rgpd !== true) errors.rgpd = "Merci d'accepter l'utilisation de vos informations.";

  const message = cleanMultiline(b.message, 3000);

  const rawDetails = typeof b.details === "object" && b.details !== null ? (b.details as Record<string, unknown>) : {};
  const details: Partial<Record<DetailField, string>> = {};
  for (const key of Object.keys(detailFields) as DetailField[]) {
    const value = clean(rawDetails[key], 200);
    if (value) details[key] = value;
  }

  if (Object.keys(errors).length > 0 || !isServiceId(service)) {
    return { ok: false, spam: false, errors };
  }
  return {
    ok: true,
    data: { service, services: service === "plusieurs" ? services : [], nom, telephone, email, ville, message, details },
  };
}

export function serviceLabel(id: QuoteServiceId) {
  const s = quoteServices.find((q) => q.id === id);
  return s ? `${s.label} (${s.hint})` : id;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Construit l'e-mail (sujet, HTML, texte) envoyé à l'entreprise. */
export function buildContactEmail(d: ContactRequest) {
  const prestation =
    d.service === "plusieurs" ? d.services.map(serviceLabel).join(", ") : serviceLabel(d.service);
  const telHref = `tel:${d.telephone.replace(/[^\d+]/g, "")}`;

  const rows: [string, string, string?][] = [
    ["Prestation", prestation],
    ["Nom", d.nom],
    ["Téléphone", d.telephone, telHref],
    ["E-mail", d.email || "Non renseigné", d.email ? `mailto:${d.email}` : undefined],
    ["Ville / CP", d.ville],
    ...(Object.entries(d.details) as [DetailField, string][]).map(
      ([k, v]) => [detailFields[k], v] as [string, string],
    ),
  ];

  const subject = `Nouvelle demande de devis — ${
    d.service === "plusieurs" ? "Plusieurs prestations" : serviceLabel(d.service)
  } — ${d.nom} (${d.ville})`;

  const text = [
    `Nouvelle demande reçue depuis ${site.url}`,
    "",
    ...rows.map(([k, v]) => `${k} : ${v}`),
    "",
    "Message :",
    d.message || "(aucun message)",
    "",
    d.email ? "→ Répondez directement à cet e-mail pour écrire au client." : "→ Le client n'a pas laissé d'e-mail : rappelez-le au numéro ci-dessus.",
  ].join("\n");

  const rowHtml = rows
    .map(
      ([k, v, href]) => `<tr>
  <td style="padding:10px 14px;border-bottom:1px solid #e8e4e0;color:#6b6b6b;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td>
  <td style="padding:10px 14px;border-bottom:1px solid #e8e4e0;color:#000;font-size:15px;font-weight:600">${
    href ? `<a href="${escapeHtml(href)}" style="color:#222d52">${escapeHtml(v)}</a>` : escapeHtml(v)
  }</td>
</tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="fr"><body style="margin:0;background:#f5f2ee;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f2ee;padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e8e4e0">
  <tr><td style="background:#222d52;padding:20px 24px;border-bottom:4px solid #d2b68a">
    <p style="margin:0;color:#d2b68a;font-size:12px;letter-spacing:2px;text-transform:uppercase">${escapeHtml(site.name)}</p>
    <h1 style="margin:6px 0 0;color:#fdffff;font-size:20px">Nouvelle demande de devis</h1>
  </td></tr>
  <tr><td style="padding:8px 10px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowHtml}</table>
  </td></tr>
  <tr><td style="padding:8px 24px 4px;color:#6b6b6b;font-size:13px">Message du client</td></tr>
  <tr><td style="padding:0 24px 20px"><div style="background:#f5f2ee;border-radius:8px;padding:14px;color:#000;font-size:15px;line-height:1.5;white-space:pre-wrap">${
    d.message ? escapeHtml(d.message) : "<em>Aucun message</em>"
  }</div></td></tr>
  <tr><td style="padding:0 24px 24px">
    <a href="${escapeHtml(telHref)}" style="display:inline-block;background:#d2b68a;color:#000;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:8px;margin:0 8px 8px 0">Appeler ${escapeHtml(d.nom)}</a>
    ${d.email ? `<span style="color:#6b6b6b;font-size:13px">ou cliquez sur « Répondre » pour lui écrire.</span>` : ""}
  </td></tr>
</table>
<p style="color:#8a8a8a;font-size:12px;margin:16px 0 0">Envoyé automatiquement depuis le formulaire de ${escapeHtml(site.url)}</p>
</td></tr></table>
</body></html>`;

  return { subject, html, text };
}
