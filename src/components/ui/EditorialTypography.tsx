import type { ReactNode } from "react";

type HeadingProps = {
  label: string;
  title: string;
  accent?: string;
  as?: "h1" | "h2";
  id?: string;
};

export function EditorialHeading({ label, title, accent, as: Heading = "h2", id }: HeadingProps) {
  return (
    <header className="editorial-section-heading">
      <p className="editorial-kicker"><span className="editorial-dot" aria-hidden="true" />{label}</p>
      <Heading id={id} className={Heading === "h1" ? "editorial-hero-title" : "editorial-section-title"}>
        {title}{accent && <> <span className="editorial-muted">{accent}</span></>}
      </Heading>
    </header>
  );
}

export function EditorialCTA({ href, children, caption }: { href: string; children: ReactNode; caption?: string }) {
  return (
    <div className="editorial-cta-block">
      <a className="editorial-cta" href={href}>
        {children}
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="m7 5 3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      {caption && <p className="editorial-caption">{caption}</p>}
    </div>
  );
}
