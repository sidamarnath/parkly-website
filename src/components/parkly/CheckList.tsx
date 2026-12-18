export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="hero-points" role="list">
      {items.map((item) => (
        <li key={item}>
          <span className="check" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
