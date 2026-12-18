import type { ComponentType } from 'react';
import { AboutPage } from './AboutPage';
import { CompanyPage } from './CompanyPage';
import { ParklyPage } from './ParklyPage';
import { PrivacyPage } from './PrivacyPage';
import { SupportPage } from './SupportPage';
import { TermsPage } from './TermsPage';

/** Keys match the data-page attribute in each HTML file. */
const pages = new Map<string, ComponentType>([
  ['company', CompanyPage],
  ['about', AboutPage],
  ['parkly', ParklyPage],
  ['support', SupportPage],
  ['privacy', PrivacyPage],
  ['terms', TermsPage],
]);

export function getPage(name: string | undefined): ComponentType {
  const page = name === undefined ? undefined : pages.get(name);
  if (!page) throw new Error(`Unknown page: ${name}`);
  return page;
}
