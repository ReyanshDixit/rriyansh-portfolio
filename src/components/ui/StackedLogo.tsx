import React from "react";
export function StackedLogo() {
  return (
    <picture className="stacked-logo" aria-hidden="true">
      <source media="(prefers-reduced-motion: reduce)" srcSet="/favicon.svg" />
      <img src="/assets/stacked-r.svg" width="40" height="40" alt="" decoding="async" />
    </picture>
  );
}

export function BrandHome({ compact = false }: { compact?: boolean }) {
  return <a className="stacked-brand-home" href="/" aria-label="Reyansh Dixit · Home">
    <StackedLogo />
    {!compact && <span>Reyansh Dixit</span>}
  </a>;
}
