import type { Link } from '../data/projects';

export const Parts = ({ links }: { links: Link[] }) => (
  <ul className="parts">
    {links.map((l) => (
      <li key={l.url}>
        <a href={l.url}>{l.label}</a>
      </li>
    ))}
  </ul>
);
