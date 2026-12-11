// Parkly website: mobile menu, "How it works" tabs and the host earnings calculator.

// Same fee as the app (lib/fees.ts): 15%, in basis points, rounded to the cent.
const PLATFORM_FEE_BPS = 1500;

const money = (cents) =>
  (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Tabs (arrow keys move between them)
document.querySelectorAll('[data-tabs]').forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
});

// Host earnings calculator
const price = document.getElementById('calc-price');
const spaces = document.getElementById('calc-spaces');
const events = document.getElementById('calc-events');
if (price && spaces && events) {
  const read = (input, min, max) => {
    const n = Number(input.value);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
  };
  const update = () => {
    const totalCents = Math.round(read(price, 0, 500) * 100) * Math.round(read(spaces, 1, 50));
    const feeCents = Math.round((totalCents * PLATFORM_FEE_BPS) / 10000);
    const payoutCents = totalCents - feeCents;
    document.getElementById('calc-total').textContent = money(totalCents);
    document.getElementById('calc-fee').textContent = '−' + money(feeCents);
    document.getElementById('calc-payout').textContent = money(payoutCents);
    document.getElementById('calc-month').textContent = money(payoutCents * Math.round(read(events, 1, 31)));
  };
  [price, spaces, events].forEach((input) => input.addEventListener('input', update));
  update();
}

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
