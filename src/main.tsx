import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { editorialPath } from './seo/model-paths';
import { initializeAnalytics } from './lib/optionalAnalytics';
import './index.css';
import './styles/accessible-gradients.css';
import './styles/editorial-typography.css';
import './styles/portfolio-background.css';
import './styles/portfolio-grid.css';
import './styles/paper-portfolio.css';
import './styles/intro-editorial.css';

import './components/projects/model-study.css';
import './components/projects/portfolio-projects.css';
import './styles/stacked-logo.css';
import './styles/editorial-surfaces.css';
import './styles/typography.css';
import { BrandHome } from './components/ui/StackedLogo';

initializeAnalytics();

const element = document.getElementById('root')!;
function BrandedPage({ children }: { children: ReactNode }) {
  if (window.location.pathname === '/') return children;
  return <>
    <header className="site-inner-brand"><BrandHome compact /></header>
    {children}
    <footer className="site-inner-brand"><BrandHome /></footer>
  </>;
}

if (window.location.pathname.replace(/\/+$/, '') === editorialPath) {
  void import('./components/projects/EditorialStandards').then(({ EditorialStandards }) =>
    createRoot(element).render(<StrictMode><BrandedPage><EditorialStandards /></BrandedPage></StrictMode>));
} else {
  void import('./App').then(({ default: App }) =>
    createRoot(element).render(<StrictMode><BrandedPage><App /></BrandedPage></StrictMode>));
}
