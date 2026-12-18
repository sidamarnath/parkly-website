import { ProductsMenu } from './ProductsMenu';

/** The Erudite 42 bar at the top of every page. */
export function CompanyBar() {
  return (
    <div className="company-bar">
      <div className="container company-bar-inner">
        <nav className="company-nav" aria-label="Erudite 42">
          <ProductsMenu />
          <a className="company-nav-item" href="about.html">
            About Us
          </a>
        </nav>
        <a className="company-logo" href="./">
          <img src="assets/erudite42-logo.png" alt="Erudite 42 home" width="900" height="168" />
        </a>
      </div>
    </div>
  );
}
