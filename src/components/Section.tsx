import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  note?: ReactNode;
  alt?: boolean;
  children: ReactNode;
}

/** A top-level page section with a heading row. Layout inside is up to each section. */
export function Section({ id, title, note, alt = false, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className={`section${alt ? " section--alt" : ""}`} aria-labelledby={headingId}>
      <div className="container">
        <header className="section-head">
          <h2 className="section-head__title" id={headingId}>
            {title}
          </h2>
          {note && <p className="section-head__note">{note}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
