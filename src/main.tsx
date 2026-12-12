import { StrictMode, useLayoutEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { modelLocaleForPath, editorialPath } from './seo/model-paths';
import { projectStudyForPath } from './seo/project-paths';
import './components/projects/project-list.css';
import { initializeAnalytics } from './lib/optionalAnalytics';
import './index.css';
import './styles/accessible-gradients.css';
import './styles/editorial-typography.css';
import './styles/portfolio-background.css';
import './styles/portfolio-grid.css';
import './styles/paper-portfolio.css';
import './styles/intro-editorial.css';

import './components/projects/model-study.css';
import './styles/stacked-logo.css';
import { BrandHome } from './components/ui/StackedLogo';

initializeAnalytics();

const element = document.getElementById('root')!;
const locale = modelLocaleForPath(window.location.pathname);
const projectStudy = projectStudyForPath(window.location.pathname);
function BrandedPage({ children }: { children: ReactNode }) {
  useLayoutEffect(() => { document.getElementById('site-boot-logo')?.remove(); }, []);
  if (window.location.pathname === '/') return children;
  return <>
    <header className="site-inner-brand"><BrandHome compact /></header>
    {children}
    <footer className="site-inner-brand"><BrandHome /></footer>
  </>;
}

if (locale) {
  void import('./components/projects/ModelStudyPage').then(({ default: ModelStudyPage }) =>
    createRoot(element).render(<StrictMode><BrandedPage><ModelStudyPage initialLocale={locale} /></BrandedPage></StrictMode>));
} else if (projectStudy) {
  void import('./components/projects/ProjectStudyPage').then(({ default: ProjectStudyPage }) =>
    createRoot(element).render(<StrictMode><BrandedPage><ProjectStudyPage slug={projectStudy.slug} initialLocale={projectStudy.locale} /></BrandedPage></StrictMode>));
} else if (window.location.pathname.replace(/\/+$/, '') === editorialPath) {
  void import('./components/projects/EditorialStandards').then(({ EditorialStandards }) =>
    createRoot(element).render(<StrictMode><BrandedPage><EditorialStandards /></BrandedPage></StrictMode>));
} else {
  void import('./App').then(({ default: App }) =>
    createRoot(element).render(<StrictMode><BrandedPage><App /></BrandedPage></StrictMode>));
}
