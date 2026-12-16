import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { getPage } from './pages';

/** Renders a page to HTML. Used by the prerender plugin in vite.config.ts. */
export function renderPage(name: string): string {
  const Page = getPage(name);
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
