import { StrictMode } from 'react';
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

initializeAnalytics();

const element = document.getElementById('root')!;
const locale = modelLocaleForPath(window.location.pathname);
const projectStudy = projectStudyForPath(window.location.pathname);
if (locale) {
  void import('./components/projects/ModelStudyPage').then(({ default: ModelStudyPage }) =>
    createRoot(element).render(<StrictMode><ModelStudyPage initialLocale={locale} /></StrictMode>));
} else if (projectStudy) {
  void import('./components/projects/ProjectStudyPage').then(({ default: ProjectStudyPage }) =>
    createRoot(element).render(<StrictMode><ProjectStudyPage slug={projectStudy.slug} initialLocale={projectStudy.locale} /></StrictMode>));
} else if (window.location.pathname.replace(/\/+$/, '') === editorialPath) {
  void import('./components/projects/EditorialStandards').then(({ EditorialStandards }) =>
    createRoot(element).render(<StrictMode><EditorialStandards /></StrictMode>));
} else {
  void import('./App').then(({ default: App }) =>
    createRoot(element).render(<StrictMode><App /></StrictMode>));
}
