import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { getPage } from './pages';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

const Page = getPage(root.dataset.page);

hydrateRoot(
  root,
  <StrictMode>
    <Page />
  </StrictMode>,
);
