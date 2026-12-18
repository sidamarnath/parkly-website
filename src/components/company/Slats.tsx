/** Background shapes for the hero, echoing the three slanted bars of the Erudite 42 logo. */
export function Slats() {
  return (
    <svg className="co-slats" viewBox="0 0 900 640" aria-hidden="true">
      <defs>
        <linearGradient id="slat-fill" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0038ff" />
          <stop offset="0.55" stopColor="#0084ff" />
          <stop offset="1" stopColor="#00dcff" />
        </linearGradient>
      </defs>
      <g fill="url(#slat-fill)">
        <path d="M290 40Q312 16 346 16H900L778 152Q756 176 722 176H168Z" />
        <path d="M194 256Q216 232 250 232H804L682 368Q660 392 626 392H72Z" />
        <path d="M290 472Q312 448 346 448H780L658 584Q636 608 602 608H168Z" />
      </g>
    </svg>
  );
}
