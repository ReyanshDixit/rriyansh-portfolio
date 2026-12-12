import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { modelLocaleForPath } from './seo/model-paths';
import './index.css';
import './styles/accessible-gradients.css';
import './styles/editorial-typography.css';
import './styles/portfolio-background.css';
import './styles/portfolio-grid.css';
import './styles/paper-portfolio.css';
import './styles/intro-editorial.css';

import './components/projects/model-study.css';

const element = document.getElementById('root')!;
const locale = modelLocaleForPath(window.location.pathname);
if (locale) {
  void import('./components/projects/ModelStudyPage').then(({ default: ModelStudyPage }) =>
    createRoot(element).render(<StrictMode><ModelStudyPage initialLocale={locale} /></StrictMode>));
} else {
  void import('./App').then(({ default: App }) =>
    createRoot(element).render(<StrictMode><App /></StrictMode>));
}
