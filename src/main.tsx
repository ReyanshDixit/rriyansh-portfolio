import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './styles/accessible-gradients.css';
import './styles/editorial-typography.css';
import './styles/portfolio-background.css';
import './styles/portfolio-grid.css';
import './styles/paper-portfolio.css';
import './styles/intro-editorial.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
