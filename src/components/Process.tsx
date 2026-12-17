import { CalendarCheck, House, MessageCircle, Sparkles } from "lucide-react";

const steps = [
  { icon: MessageCircle, title: "Demande de devis", text: "Formulaire, WhatsApp ou téléphone. Envoyez quelques photos si possible." },
  { icon: CalendarCheck, title: "Rendez-vous rapide", text: "On fixe ensemble un créneau qui vous arrange, même en semaine au travail." },
  { icon: House, title: "Intervention chez vous", text: "J'arrive avec tout le matériel professionnel : vous n'avez rien à déplacer." },
  { icon: Sparkles, title: "Résultat garanti", text: "Vous validez le résultat. Satisfait ou re-traité gratuitement." },
];

export function Process() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="card relative p-6">
          <span className="absolute top-5 right-5 font-display text-4xl font-black text-ink-700" aria-hidden="true">
            {i + 1}
          </span>
          <step.icon className="mb-4 size-7 text-brand-400" aria-hidden="true" />
          <h3 className="font-semibold text-white">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
