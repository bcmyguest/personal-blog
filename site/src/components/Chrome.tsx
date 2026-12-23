import { href } from '../lib';
import { site } from '../site.config.mjs';

export function TopBar() {
  return (
    <header className="wrap topbar">
      <a className="home" href={href()}>
        {site.name}
      </a>
      <div className="tools">
        <button type="button" id="theme" hidden>
          Dark theme
        </button>
        <a href={site.profileUrl}>GitHub</a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap foot">
      <p>
        Built with React and Astro. <a href={site.repoUrl}>Source of this site</a>
      </p>
    </footer>
  );
}
