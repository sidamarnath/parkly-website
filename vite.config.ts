import react from '@vitejs/plugin-react';
import { defineConfig, runnerImport, type Plugin } from 'vite';

/**
 * Puts each page's rendered HTML into its file, so the text is there before any JavaScript
 * runs. Search engines can read it, and links such as ./#faq scroll to the right place.
 */
function prerender(): Plugin {
  return {
    name: 'parkly-prerender',
    transformIndexHtml: {
      order: 'post',
      async handler(html) {
        const page = /<div id="root" data-page="([^"]+)">/.exec(html)?.[1];
        if (!page) throw new Error('Expected <div id="root" data-page="..."> in the HTML file');

        const { module } = await runnerImport<typeof import('./src/prerender')>('/src/prerender.tsx');
        const content = module.renderPage(page);
        return html.replace('<!--app-->', () => content);
      },
    },
  };
}

export default defineConfig({
  // Relative URLs work both at github.io/parkly-website/ and on a custom domain.
  base: './',
  // Every page is its own HTML file, so unknown addresses are a 404 rather than the home page.
  appType: 'mpa',
  plugins: [react(), prerender()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'about.html', 'parkly.html', 'support.html', 'privacy.html', 'terms.html'],
    },
  },
});
