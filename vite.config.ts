import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import { skillCategories } from './src/lib/skills';

const site = 'https://iamreyansh.online';
const pages = [
  { path: 'certificates', title: 'Certificates', description: 'Here are my certificates.' },
  { path: 'contact', title: 'Contact', description: 'Here are the options to connect with me.' },
  { path: 'skills', title: 'Technical skills', description: 'Explore the frontend, backend, cloud and AI tools Reyansh Dixit uses to build websites and intelligent automation.' },
  { path: 'privacy-policy', title: 'Privacy Policy', description: 'How this portfolio handles visits, cookies and contact information.' },
  { path: 'terms-of-service', title: 'Terms of Service', description: 'Terms for using the portfolio of Reyansh Dixit.' },
];

function routePages(): Plugin {
  return {
    name: 'portfolio-route-pages',
    apply: 'build',
    closeBundle() {
      const home = readFileSync('dist/index.html', 'utf8');
      for (const { path, title, description } of pages) {
        const name = title + ' | Reyansh Dixit';
        const url = site + '/' + path;
        const overview = path === 'skills' ? skillCategories.map(group =>
          `<section><h2>${group.title}</h2><ul>${group.skills.map(skill => `<li>${skill.description}</li>`).join('')}</ul></section>`
        ).join('') : '';
        const html = home
          .replace(/<title>.*?<\/title>/, `<title>${name}</title>`)
          .replace(/((?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, '$1' + name)
          .replace(/((?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, '$1' + description)
          .replace(/(rel="canonical" href="|property="og:url" content=")[^"]+/g, '$1' + url)
          .replace(/<div id="root">[\s\S]*?<\/main><\/div>/, `<div id="root"><main><a href="/">Portfolio</a><h1>${title}</h1><p>${description}</p>${overview}</main></div>`);
        mkdirSync(`dist/${path}`, { recursive: true });
        writeFileSync(`dist/${path}/index.html`, html);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), routePages()],
  build: { rollupOptions: { input: { portfolio: 'index.html', cymatic: 'cymatic.html' } } },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  optimizeDeps: { exclude: ['lucide-react'] },
});
