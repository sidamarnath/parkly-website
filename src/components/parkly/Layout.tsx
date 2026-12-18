import type { ReactNode } from 'react';
import { CompanyBar } from '../company/CompanyBar';
import { Footer } from './Footer';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  /** True on Parkly's main page, where the menu links scroll instead of changing page. */
  isHome?: boolean;
  mainClassName?: string;
  /** Extra sentence at the end of the footer's legal line. */
  footerNote?: string;
}

export function Layout({ children, isHome = false, mainClassName, footerNote }: LayoutProps) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CompanyBar />
      <Header isHome={isHome} />
      <main id="main" className={mainClassName}>
        {children}
      </main>
      <Footer note={footerNote} />
    </>
  );
}
