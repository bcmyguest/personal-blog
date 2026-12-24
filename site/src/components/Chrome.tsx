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

export function TopBar() {
  return (
    <header className="wrap topbar">
      <a className="home" href={href()}>
        {site.name}
      </a>
      <button type="button" id="theme" hidden>
        Dark theme
      </button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap foot">
      <Contact />
      <p>
        Built with React and Astro. <a href={site.repoUrl}>Source of this site</a>
      </p>
    </footer>
  );
}
