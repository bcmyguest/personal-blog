import { href } from '../lib';
import { GROUPS, projects, type Project } from '../data/projects';
import { visuals } from './visuals';

/** Figures that stay after the text on a phone: long, or with links whose tab order must match. */
const TALL = ['config', 'personal-skills', 'smarter-compact', 'temmo', 'templates'];

export function ProjectPage({ project }: { project: Project }) {
  const v = visuals[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const group = GROUPS.find((g) => g.id === project.group)!;
  return (
    <main id="main" className="wrap project">
      <header>
        <p className="where">
          <a href={href(`#${group.id}`)}>{group.title}</a>
        </p>
        <h1>{project.slug}</h1>
        <p className="lead">{project.line}</p>
        <p className="meta">
          {project.stack}. Started {project.started}.
        </p>
      </header>
      <div className="cols">
        <div className="prose">
          {project.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {project.note && <p className="note">{project.note}</p>}
          <ul className="links">
            <li>
              <a href={project.repo}>{project.slug === 'templates' ? 'Templates on GitHub' : 'Source on GitHub'}</a>
            </li>
            {project.site && (
              <li>
                <a href={project.site.url}>{project.site.label}</a>
              </li>
            )}
          </ul>
        </div>
        <figure className={TALL.includes(project.slug) ? undefined : 'first'}>
          <div className={`fig fig-${project.slug}`}>{v.figure}</div>
          <figcaption>{v.caption}</figcaption>
        </figure>
      </div>
      <nav className="next" aria-label="More projects">
        <a href={href(`projects/${next.slug}/`)}>
          <span className="meta">Next project</span>
          <strong>{next.slug}</strong>
          <span>{next.line}</span>
        </a>
        <a href={href()}>All projects</a>
      </nav>
    </main>
  );
}
