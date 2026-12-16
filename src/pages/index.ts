import type { ComponentType } from 'react';
import { HomePage } from './HomePage';
import { PrivacyPage } from './PrivacyPage';
import { SupportPage } from './SupportPage';
import { TermsPage } from './TermsPage';

/** Keys match the data-page attribute in each HTML file. */
const pages = new Map<string, ComponentType>([
  ['home', HomePage],
  ['support', SupportPage],
  ['privacy', PrivacyPage],
  ['terms', TermsPage],
]);

export function getPage(name: string | undefined): ComponentType {
  const page = name === undefined ? undefined : pages.get(name);
  if (!page) throw new Error(`Unknown page: ${name}`);
  return page;
}
