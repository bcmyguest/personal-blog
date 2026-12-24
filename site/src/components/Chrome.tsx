import { href } from '../lib';
import { site } from '../site.config.mjs';

export const Contact = () => (
  <ul className="contact">
    <li>
      <a href={site.profileUrl}>GitHub</a>
    </li>
    <li>
      <a href={site.linkedinUrl}>LinkedIn</a>
    </li>
    <li>
      <a href={`mailto:${site.email}`}>{site.email}</a>
    </li>
  </ul>
);

export function TopBar({ home }: { home: boolean }) {
  return (
    <header className="band">
      <div className="wrap topbar">
        {home ? <span /> : <a href={href()}>{site.name}</a>}
        <nav aria-label="Site">
          <a href={href('blog/')}>Blog</a>
          <button type="button" id="theme" hidden>
            Dark theme
          </button>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap foot">
      <p>
        <a href={site.repoUrl}>The code for this site</a>
      </p>
    </footer>
  );
}
