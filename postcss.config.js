import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

// Vite runs PostCSS on each imported stylesheet by itself. Tailwind errors
// when that file uses `@layer base|components|utilities` but does not contain
// the matching `@tailwind` directive. Add the missing directives first.
function ensureTailwindDirectives() {
  return {
    postcssPlugin: 'ensure-tailwind-directives',
    Once(root) {
      const found = new Set();
      root.walkAtRules('tailwind', (atRule) => {
        found.add(String(atRule.params).trim());
      });
      const missing = [];
      root.walkAtRules('layer', (atRule) => {
        const name = String(atRule.params).trim();
        if ((name === 'base' || name === 'components' || name === 'utilities') && !found.has(name) && !missing.includes(name)) {
          missing.push(name);
        }
      });
      for (const name of missing.reverse()) {
        root.prepend({ name: 'tailwind', params: name });
      }
    },
  };
}
ensureTailwindDirectives.postcss = true;

export default {
  plugins: [
    ensureTailwindDirectives(),
    tailwindcss(),
    autoprefixer(),
  ],
};
