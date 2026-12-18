import { useCurrentYear } from '../../lib/useCurrentYear';
import { products } from './products';

export function CompanyFooter() {
  const year = useCurrentYear();

  return (
    <footer className="co-footer">
      <div className="container co-footer-inner">
        <p>© {year} Erudite 42</p>
        <nav aria-label="Footer">
          {products.map(({ name, href }) => (
            <a key={name} href={href}>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
