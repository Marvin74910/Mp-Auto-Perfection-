import { ChevronRight } from "lucide-react";
import { faq } from "@/data/site";

/** FAQ accessible sans JavaScript (<details>). Le JSON-LD FAQPage est généré à partir des mêmes données. */
export function Faq({ items = faq }: { items?: typeof faq }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-marble/15 rounded-2xl border border-marble/15 bg-velvet/25">
      {items.map((item, i) => (
        <details key={item.question} className="group p-5 sm:p-6" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <h3 className="font-semibold text-pearl sm:text-lg">{item.question}</h3>
            <ChevronRight
              className="mt-1 size-5 shrink-0 text-champagne transition-transform group-open:rotate-90"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 leading-relaxed text-silk/80">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
