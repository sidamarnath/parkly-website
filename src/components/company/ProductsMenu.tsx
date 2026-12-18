import { useEffect, useRef, useState } from 'react';
import { products } from './products';

export function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape, or on a click or Tab that leaves the menu.
  useEffect(() => {
    if (!open) return;
    const closeIfOutside = (event: Event) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', closeIfOutside);
    document.addEventListener('focusin', closeIfOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeIfOutside);
      document.removeEventListener('focusin', closeIfOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <div className="products-menu" ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className="company-nav-item products-toggle"
        aria-expanded={open}
        aria-controls="products-list"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        Products
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul id="products-list" className="products-list" role="list" hidden={!open}>
        {products.map(({ name, tagline, href, icon }) => (
          <li key={name}>
            <a href={href}>
              <img src={icon} alt="" width="40" height="40" />
              <span>
                <strong>{name}</strong>
                <small>{tagline}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
