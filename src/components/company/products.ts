export interface Product {
  name: string;
  tagline: string;
  href: string;
  icon: string;
}

/** Everything in the Products menu. Add new products here. */
export const products: Product[] = [
  {
    name: 'Parkly',
    tagline: 'Event-day parking marketplace',
    href: 'parkly.html',
    icon: 'assets/parkly-logo.svg',
  },
];
