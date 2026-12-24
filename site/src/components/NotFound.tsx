import { href } from '../lib';
import { projects } from '../data/projects';

export function NotFound() {
  return (
    <main id="main" className="wrap lost">
      <h1>This address has no page.</h1>
      <p className="lead">
        Go to the <a href={href()}>list of projects</a>, or straight to one of them:
      </p>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <a href={href(`projects/${p.slug}/`)}>{p.slug}</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
