"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Phone, Send, Star } from "lucide-react";
import { links, quoteServices, site, type QuoteServiceId } from "@/data/site";
import { HONEYPOT_FIELD, detailFields } from "@/lib/contact";
import { WhatsAppIcon } from "./icons";

type Status = "idle" | "sending" | "success" | "error";

const serviceIds = quoteServices.map((s) => s.id) as string[];

function isServiceId(value: string | null): value is QuoteServiceId {
  return value !== null && serviceIds.includes(value);
}

/** Lit ?service=… dans l'URL pour présélectionner la prestation. */
export function QuoteFormWithParams() {
  const params = useSearchParams();
  const requested = params.get("service");
  const initial = isServiceId(requested) ? requested : undefined;
  return <QuoteForm key={initial ?? "none"} initialService={initial} />;
}

export function QuoteForm({ initialService }: { initialService?: QuoteServiceId }) {
  const uid = useId();
  const [service, setService] = useState<QuoteServiceId | "">(initialService ?? "");
  const [multi, setMulti] = useState<QuoteServiceId[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const selected = quoteServices.find((s) => s.id === service);
  const furnitureSelected: QuoteServiceId[] =
    service === "plusieurs"
      ? multi.filter((id) => quoteServices.find((s) => s.id === id)?.kind === "mobilier")
      : selected?.kind === "mobilier"
        ? [selected.id]
        : [];
  const autoSelected =
    selected?.kind === "auto" ||
    (service === "plusieurs" && multi.some((id) => quoteServices.find((s) => s.id === id)?.kind === "auto"));

  function toggleMulti(id: QuoteServiceId) {
    setMulti((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (name: string) => String(data.get(name) ?? "").trim();

    if (!service) {
      setError("Veuillez choisir une prestation.");
      return;
    }
    if (service === "plusieurs" && multi.length === 0) {
      setError("Cochez au moins une prestation.");
      return;
    }

    const details: Record<string, string> = {};
    for (const key of Object.keys(detailFields)) {
      if (get(key)) details[key] = get(key);
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          services: service === "plusieurs" ? multi : [],
          nom: get("nom"),
          telephone: get("telephone"),
          email: get("email"),
          ville: get("ville"),
          message: get("message"),
          rgpd: data.get("rgpd") === "on",
          details,
          [HONEYPOT_FIELD]: get(HONEYPOT_FIELD),
        }),
      });
      const result = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string; fields?: Record<string, string> }
        | null;
      if (res.ok && result?.ok) {
        setStatus("success");
        form.reset();
        setMulti([]);
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const fieldErrors = result?.fields ? Object.values(result.fields) : [];
      setError(fieldErrors.length > 0 ? fieldErrors.join(" ") : "");
      setStatus("error");
    } catch {
      setError("");
      setStatus("error");
    }
  }

  const id = (name: string) => `${uid}-${name}`;

  if (status === "success") {
    return (
      <div role="status" className="card scroll-mt-28 p-6 text-center sm:p-10">
        <CircleCheck className="mx-auto size-12 text-champagne" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-bold text-pearl">Demande envoyée, merci !</h3>
        <p className="mx-auto mt-3 max-w-md text-silk/80">
          J&apos;ai bien reçu votre demande et je vous recontacte sous 2 h (du lundi au samedi, de 8h à 20h). Pour une question urgente, appelez-moi au{" "}
          <a href={links.tel} className="font-semibold text-pearl underline underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-onyx hover:bg-[#1fb957]">
            <WhatsAppIcon className="size-5" /> Envoyer des photos sur WhatsApp
          </a>
          <button type="button" onClick={() => setStatus("idle")} className="btn-ghost">
            Faire une autre demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      aria-busy={status === "sending"}
      className="card relative scroll-mt-28 space-y-6 p-5 sm:p-8"
      aria-describedby={id("intro")}
    >
      <p id={id("intro")} className="text-sm text-silk/80">
        Remplissez ce formulaire : votre demande m&apos;est envoyée directement par e-mail. Réponse sous 2 h
        (lundi au samedi, 8h–20h), devis gratuit et sans engagement.
      </p>

      {/* Champ piège anti-spam : invisible pour les visiteurs, rempli uniquement par les robots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id(HONEYPOT_FIELD)}>Ne pas remplir ce champ</label>
        <input id={id(HONEYPOT_FIELD)} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset>
        <legend className="label">
          Prestation souhaitée <span className="text-pearl">*</span>
        </legend>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {quoteServices.map((s) => {
            const checked = service === s.id;
            return (
              <label
                key={s.id}
                className={`relative flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
                  checked
                    ? "border-champagne bg-velvet"
                    : s.featured
                      ? "border-marble/30 bg-velvet/25 hover:border-champagne"
                      : "border-marble/30 bg-velvet/25 hover:border-marble/50"
                } ${s.featured ? "sm:col-span-2" : ""}`}
              >
                <input
                  type="radio"
                  name="service"
                  value={s.id}
                  checked={checked}
                  onChange={() => setService(s.id)}
                  required
                  className="size-4 accent-champagne"
                />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-pearl">{s.label}</span>
                  <span className={`block text-xs ${s.featured ? "text-pearl" : "text-silk/70"}`}>{s.hint}</span>
                </span>
                {s.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-champagne px-2.5 py-1 text-[10px] font-bold tracking-wide text-onyx uppercase">
                    <Star className="size-3 fill-current" aria-hidden="true" /> Recommandé
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      {service === "plusieurs" && (
        <fieldset className="rounded-xl border border-marble/15 bg-velvet/25 p-4">
          <legend className="px-1 text-sm font-medium text-pearl">Cochez les prestations qui vous intéressent</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {quoteServices
              .filter((s) => s.kind !== "multiple")
              .map((s) => (
                <label key={s.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-silk">
                  <input
                    type="checkbox"
                    checked={multi.includes(s.id)}
                    onChange={() => toggleMulti(s.id)}
                    className="size-4 accent-champagne"
                  />
                  {s.label} <span className="text-xs text-silk/70">— {s.hint}</span>
                </label>
              ))}
          </div>
        </fieldset>
      )}

      {autoSelected && (
        <div>
          <label htmlFor={id("vehicule")} className="label">
            Véhicule <span className="font-normal text-silk/70">(optionnel)</span>
          </label>
          <input id={id("vehicule")} name="vehicule" className="field" placeholder="Ex. Peugeot 3008, sièges tissu, poils de chien" />
        </div>
      )}

      {furnitureSelected.length > 0 && (
        <div className="space-y-4 rounded-xl border border-marble/15 bg-velvet/25 p-4">
          <p className="text-sm font-medium text-pearl">
            Quelques précisions pour un devis juste <span className="font-normal text-silk/70">(optionnel)</span>
          </p>
          {furnitureSelected.includes("canape") && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={id("canape_places")} className="label">
                  Canapé / fauteuil : nombre de places
                </label>
                <select id={id("canape_places")} name="canape_places" className="field" defaultValue="">
                  <option value="">—</option>
                  <option>Fauteuil (1 place)</option>
                  <option>2 places</option>
                  <option>3 places</option>
                  <option>4 places et +</option>
                  <option>Canapé d&apos;angle</option>
                  <option>Plusieurs éléments</option>
                </select>
              </div>
              <div>
                <label htmlFor={id("canape_tissu")} className="label">
                  Type de tissu
                </label>
                <select id={id("canape_tissu")} name="canape_tissu" className="field" defaultValue="">
                  <option value="">—</option>
                  <option>Tissu</option>
                  <option>Microfibre / suédine</option>
                  <option>Velours</option>
                  <option>Lin / coton</option>
                  <option>Je ne sais pas</option>
                </select>
              </div>
            </div>
          )}
          {furnitureSelected.includes("matelas") && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={id("matelas_taille")} className="label">
                  Matelas : dimensions
                </label>
                <select id={id("matelas_taille")} name="matelas_taille" className="field" defaultValue="">
                  <option value="">—</option>
                  <option>1 place (90×190)</option>
                  <option>2 places (140×190)</option>
                  <option>Queen (160×200)</option>
                  <option>King (180×200)</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label htmlFor={id("matelas_quantite")} className="label">
                  Nombre de matelas
                </label>
                <input id={id("matelas_quantite")} name="matelas_quantite" type="number" min={1} inputMode="numeric" className="field" placeholder="1" />
              </div>
            </div>
          )}
          {furnitureSelected.includes("tapis") && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={id("tapis_dimensions")} className="label">
                  Tapis / moquette : dimensions
                </label>
                <input id={id("tapis_dimensions")} name="tapis_dimensions" className="field" placeholder="Ex. 2 × 3 m ou 15 m²" />
              </div>
              <div>
                <label htmlFor={id("tapis_quantite")} className="label">
                  Nombre de tapis
                </label>
                <input id={id("tapis_quantite")} name="tapis_quantite" type="number" min={1} inputMode="numeric" className="field" placeholder="1" />
              </div>
            </div>
          )}
          {furnitureSelected.includes("chaises") && (
            <div>
              <label htmlFor={id("chaises_quantite")} className="label">
                Nombre de chaises
              </label>
              <input id={id("chaises_quantite")} name="chaises_quantite" type="number" min={1} inputMode="numeric" className="field" placeholder="6" />
            </div>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={id("nom")} className="label">
            Nom <span className="text-pearl">*</span>
          </label>
          <input id={id("nom")} name="nom" required minLength={2} maxLength={100} autoComplete="name" className="field" placeholder="Votre nom" />
        </div>
        <div>
          <label htmlFor={id("telephone")} className="label">
            Téléphone <span className="text-pearl">*</span>
          </label>
          <input
            id={id("telephone")}
            name="telephone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9 +.]{10,}"
            title="Numéro de téléphone (10 chiffres minimum)"
            className="field"
            placeholder="06 12 34 56 78"
          />
        </div>
      </div>

      <div>
        <label htmlFor={id("ville")} className="label">
          Ville / Code postal <span className="text-pearl">*</span>
        </label>
        <input id={id("ville")} name="ville" required minLength={2} autoComplete="address-level2" className="field" placeholder="Ex. Rumilly 74150" />
      </div>

      <div>
        <label htmlFor={id("email")} className="label">
          E-mail <span className="font-normal text-silk/70">(optionnel, pour recevoir le devis par écrit)</span>
        </label>
        <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" className="field" placeholder="vous@exemple.fr" />
      </div>

      <div>
        <label htmlFor={id("message")} className="label">
          Description du besoin
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          maxLength={3000}
          className="field resize-y"
          placeholder="Taches, odeurs (tabac, animaux), état général, disponibilités… Vous pourrez joindre des photos sur WhatsApp."
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm text-silk/80">
        <input type="checkbox" name="rgpd" required className="mt-0.5 size-4 shrink-0 accent-champagne" />
        <span>
          J&apos;accepte que mes informations soient utilisées uniquement pour traiter ma demande de devis et être
          recontacté(e). Elles ne sont ni cédées ni revendues. <span className="text-pearl">*</span>
        </span>
      </label>

      {error && status !== "error" && (
        <p role="alert" className="flex items-start gap-2 rounded-lg border border-champagne/50 bg-velvet px-4 py-3 text-sm text-pearl">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
          {error}
        </p>
      )}

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-champagne/50 bg-velvet p-4 text-sm text-pearl sm:p-5">
          <p className="flex items-start gap-2 font-semibold">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
            {error || "Oups, votre demande n'a pas pu être envoyée."}
          </p>
          <p className="mt-1 text-silk/85">
            {error ? "Corrigez ces informations puis réessayez, ou contactez-moi directement :" : "Réessayez dans un instant, ou contactez-moi directement :"}
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <a href={links.tel} className="btn-secondary">
              <Phone className="size-4" aria-hidden="true" /> Appeler le {site.phoneDisplay}
            </a>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-onyx hover:bg-[#1fb957]">
              <WhatsAppIcon className="size-4" /> Écrire sur WhatsApp
            </a>
          </div>
        </div>
      )}

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full py-4 text-base disabled:cursor-wait disabled:opacity-80">
        {status === "sending" ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden="true" />
            Envoyer ma demande de devis
          </>
        )}
      </button>

      <p className="text-center text-xs text-silk/70">
        Vous préférez en parler ?{" "}
        <a href={links.tel} className="font-semibold text-pearl underline underline-offset-4">
          {site.phoneDisplay}
        </a>{" "}
        ·{" "}
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-pearl underline underline-offset-4">
          WhatsApp
        </a>
      </p>
    </form>
  );
}
