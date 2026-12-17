"use client";

import { useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { Mail, Send, Star } from "lucide-react";
import { quoteServices, site, type QuoteServiceId } from "@/data/site";
import { WhatsAppIcon } from "./icons";

const serviceIds = quoteServices.map((s) => s.id) as string[];

function isServiceId(value: string | null): value is QuoteServiceId {
  return value !== null && serviceIds.includes(value);
}

function labelOf(id: QuoteServiceId) {
  const s = quoteServices.find((q) => q.id === id);
  return s ? `${s.label} (${s.hint})` : id;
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
  const [sent, setSent] = useState<null | "whatsapp" | "email">(null);
  const [error, setError] = useState("");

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "email" ? "email" : "whatsapp";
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

    const lines: string[] = [`Bonjour ${site.name}, je souhaite un devis.`, ""];
    if (service === "plusieurs") {
      lines.push(`Prestations : ${multi.map(labelOf).join(", ")}`);
    } else {
      lines.push(`Prestation : ${labelOf(service)}`);
    }
    if (autoSelected && get("vehicule")) lines.push(`Véhicule : ${get("vehicule")}`);

    const details: [string, string][] = [
      ["canape_places", "Canapé — nombre de places"],
      ["canape_tissu", "Canapé — type de tissu"],
      ["matelas_taille", "Matelas — dimensions"],
      ["matelas_quantite", "Matelas — quantité"],
      ["tapis_dimensions", "Tapis — dimensions"],
      ["tapis_quantite", "Tapis — quantité"],
      ["chaises_quantite", "Chaises — quantité"],
    ];
    for (const [name, label] of details) {
      if (get(name)) lines.push(`${label} : ${get(name)}`);
    }

    lines.push("", `Nom : ${get("nom")}`, `Téléphone : ${get("telephone")}`, `Ville / CP : ${get("ville")}`);
    if (get("message")) lines.push("", `Besoin : ${get("message")}`);

    const text = lines.join("\n");
    if (channel === "whatsapp") {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = `Demande de devis — ${service === "plusieurs" ? "Plusieurs prestations" : labelOf(service)}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    }
    setSent(channel);
  }

  const id = (name: string) => `${uid}-${name}`;

  return (
    <form onSubmit={handleSubmit} className="card space-y-6 p-5 sm:p-8" aria-describedby={id("intro")}>
      <p id={id("intro")} className="text-sm text-zinc-400">
        Remplissez ce formulaire : votre demande s&apos;ouvre prête à envoyer sur <strong className="text-zinc-200">WhatsApp</strong> ou
        par <strong className="text-zinc-200">e-mail</strong>. Réponse rapide, devis gratuit et sans engagement.
      </p>

      <fieldset>
        <legend className="label">
          Prestation souhaitée <span className="text-brand-400">*</span>
        </legend>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {quoteServices.map((s) => {
            const checked = service === s.id;
            return (
              <label
                key={s.id}
                className={`relative flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
                  checked
                    ? "border-brand-500 bg-brand-500/10"
                    : s.featured
                      ? "border-brand-500/40 bg-ink-900 hover:border-brand-500"
                      : "border-ink-600 bg-ink-900 hover:border-zinc-500"
                } ${s.featured ? "sm:col-span-2" : ""}`}
              >
                <input
                  type="radio"
                  name="service"
                  value={s.id}
                  checked={checked}
                  onChange={() => setService(s.id)}
                  required
                  className="size-4 accent-brand-500"
                />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-white">{s.label}</span>
                  <span className={`block text-xs ${s.featured ? "text-brand-400" : "text-zinc-500"}`}>{s.hint}</span>
                </span>
                {s.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-500 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
                    <Star className="size-3 fill-current" aria-hidden="true" /> Recommandé
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      {service === "plusieurs" && (
        <fieldset className="rounded-xl border border-ink-700 bg-ink-900 p-4">
          <legend className="px-1 text-sm font-medium text-zinc-200">Cochez les prestations qui vous intéressent</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {quoteServices
              .filter((s) => s.kind !== "multiple")
              .map((s) => (
                <label key={s.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-zinc-300">
                  <input
                    type="checkbox"
                    checked={multi.includes(s.id)}
                    onChange={() => toggleMulti(s.id)}
                    className="size-4 accent-brand-500"
                  />
                  {s.label} <span className="text-xs text-zinc-500">— {s.hint}</span>
                </label>
              ))}
          </div>
        </fieldset>
      )}

      {autoSelected && (
        <div>
          <label htmlFor={id("vehicule")} className="label">
            Véhicule <span className="font-normal text-zinc-500">(optionnel)</span>
          </label>
          <input id={id("vehicule")} name="vehicule" className="field" placeholder="Ex. Peugeot 3008, sièges tissu, poils de chien" />
        </div>
      )}

      {furnitureSelected.length > 0 && (
        <div className="space-y-4 rounded-xl border border-ink-700 bg-ink-900 p-4">
          <p className="text-sm font-medium text-zinc-200">
            Quelques précisions pour un devis juste <span className="font-normal text-zinc-500">(optionnel)</span>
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
            Nom <span className="text-brand-400">*</span>
          </label>
          <input id={id("nom")} name="nom" required autoComplete="name" className="field" placeholder="Votre nom" />
        </div>
        <div>
          <label htmlFor={id("telephone")} className="label">
            Téléphone <span className="text-brand-400">*</span>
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
          Ville / Code postal <span className="text-brand-400">*</span>
        </label>
        <input id={id("ville")} name="ville" required autoComplete="address-level2" className="field" placeholder="Ex. Rumilly 74150" />
      </div>

      <div>
        <label htmlFor={id("message")} className="label">
          Description du besoin
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          className="field resize-y"
          placeholder="Taches, odeurs (tabac, animaux), état général, disponibilités… Vous pourrez joindre des photos sur WhatsApp."
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-400">
        <input type="checkbox" name="rgpd" required className="mt-0.5 size-4 shrink-0 accent-brand-500" />
        <span>
          J&apos;accepte que mes informations soient utilisées uniquement pour traiter ma demande de devis et être
          recontacté(e). Elles ne sont ni cédées ni revendues. <span className="text-brand-400">*</span>
        </span>
      </label>

      {error && (
        <p role="alert" className="rounded-lg border border-brand-500/40 bg-brand-500/10 px-4 py-3 text-sm text-brand-400">
          {error}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <button type="submit" name="canal" value="whatsapp" className="btn bg-[#25D366] text-ink-950 hover:bg-[#1fb957]">
          <WhatsAppIcon className="size-5" />
          Envoyer sur WhatsApp
        </button>
        <button type="submit" name="canal" value="email" className="btn-primary">
          <Mail className="size-5" aria-hidden="true" />
          Envoyer par e-mail
        </button>
      </div>

      {sent && (
        <p role="status" className="flex items-start gap-2 rounded-lg border border-ink-600 bg-ink-900 px-4 py-3 text-sm text-zinc-300">
          <Send className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
          {sent === "whatsapp"
            ? "Votre message est prêt dans WhatsApp : il ne vous reste qu'à appuyer sur « Envoyer »."
            : "Votre e-mail est prêt dans votre messagerie : il ne vous reste qu'à l'envoyer."}{" "}
          Rien ne s&apos;est ouvert ? Appelez le {site.phoneDisplay}.
        </p>
      )}
    </form>
  );
}
