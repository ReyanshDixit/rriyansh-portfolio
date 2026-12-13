import React from "react";

export function BrandHome({ compact = false }: { compact?: boolean }) {
  return <a className="stacked-brand-home" href="/" aria-label="Reyansh Dixit · Home">
    <span>{compact ? "Home" : "Reyansh Dixit"}</span>
  </a>;
}
