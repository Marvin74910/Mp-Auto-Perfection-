import { strengths } from "@/data/site";
import { strengthIcons } from "./icons";

export function Strengths({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`grid gap-4 ${compact ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {strengths.map((s) => {
        const Icon = strengthIcons[s.icon];
        return (
          <li key={s.title} className={`card ${compact ? "p-4" : "p-6"}`}>
            <Icon className={`text-brand-400 ${compact ? "mb-2 size-5" : "mb-4 size-7"}`} aria-hidden="true" />
            <h3 className={`font-semibold text-white ${compact ? "text-sm" : "text-base"}`}>{s.title}</h3>
            {!compact && <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>}
          </li>
        );
      })}
    </ul>
  );
}
