interface PhoneProps {
  /** File name in public/assets/screens, without the extension. */
  screen: string;
  alt: string;
  className?: string;
  lazy?: boolean;
}

/** An app screenshot in a phone frame. */
export function Phone({ screen, alt, className, lazy = false }: PhoneProps) {
  return (
    <figure className={className ? `phone ${className}` : 'phone'}>
      <img
        loading={lazy ? 'lazy' : undefined}
        src={`assets/screens/${screen}.png`}
        alt={alt}
        width="390"
        height="844"
      />
    </figure>
  );
}
