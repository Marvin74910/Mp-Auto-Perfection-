import { ChevronRight } from "lucide-react";
import { faq } from "@/data/site";

/** FAQ accessible sans JavaScript (<details>). Le JSON-LD FAQPage est généré à partir des mêmes données. */
export function Faq({ items = faq }: { items?: typeof faq }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-ink-700 rounded-2xl border border-ink-700 bg-ink-900">
      {items.map((item, i) => (
        <details key={item.question} className="group p-5 sm:p-6" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <h3 className="font-semibold text-white sm:text-lg">{item.question}</h3>
            <ChevronRight
              className="mt-1 size-5 shrink-0 text-brand-400 transition-transform group-open:rotate-90"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 leading-relaxed text-zinc-400">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
