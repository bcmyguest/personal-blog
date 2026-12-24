import { href } from '../lib';
import { site } from '../site.config.mjs';

const ThemeButton = () => (
  <button type="button" id="theme" hidden>
    Dark theme
  </button>
);

export function TopBar({ home }: { home: boolean }) {
  if (home)
    return (
      <header className="wrap intro">
        <h1>{site.name}</h1>
        <p>{site.description}</p>
        <nav aria-label="Site">
          <a href={href('blog/')}>Blog</a>
          <a href={site.profileUrl}>GitHub</a>
          <a href={site.linkedinUrl}>LinkedIn</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <ThemeButton />
        </nav>
      </header>
    );
  return (
    <header className="wrap topbar">
      <a href={href()}>{site.name}</a>
      <nav aria-label="Site">
        <a href={href('blog/')}>Blog</a>
        <ThemeButton />
      </nav>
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
