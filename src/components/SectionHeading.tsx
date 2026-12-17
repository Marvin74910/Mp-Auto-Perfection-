import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={`mb-10 max-w-3xl sm:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="eyebrow mb-3">
          <span className="h-px w-6 bg-brand-500" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {children && <div className="lead mt-4">{children}</div>}
    </div>
  );
}
