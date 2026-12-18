import type { ReactNode } from 'react';
import { Layout } from './Layout';

/** Layout for the text pages: support, privacy and terms. */
export function DocLayout({ children }: { children: ReactNode }) {
  return (
    <Layout mainClassName="doc">
      <article className="container container-narrow">{children}</article>
    </Layout>
  );
}
