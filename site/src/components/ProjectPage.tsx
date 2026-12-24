import { href } from '../lib';
import { projects, type Project } from '../data/projects';
import { visuals, type Visual } from './visuals';

/** Figures that stay after the text on a phone, because they are long. */
const TALL = ['local-bnb', 'switchplinth', 'temmo'];

export function ProjectPage({ project }: { project: Project }) {
  const v = visuals[project.slug] as Visual | undefined;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="main" className="wrap project">
      <header>
        <p className="where">
          <a href={href()}>All projects</a>
        </p>
        <h1>{project.slug}</h1>
        <p className="lead">{project.line}</p>
        <p className="meta">
          {project.stack}. Started {project.started}.
        </p>
      </header>
      <div className={v ? 'cols' : undefined}>
        <div className="prose">
          {project.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {project.note && <p className="note">{project.note}</p>}
          <ul className="links">
            <li>
              {project.repo ? (
                <a href={project.repo}>{project.slug === 'templates' ? 'Templates on GitHub' : 'Source on GitHub'}</a>
              ) : (
                <span>Code is private</span>
              )}
            </li>
            {project.site && (
              <li>
                <a href={project.site.url}>{project.site.label}</a>
              </li>
            )}
          </ul>
        </div>
        {v && (
          <figure className={TALL.includes(project.slug) ? undefined : 'first'}>
            <div className={`fig fig-${project.slug}`}>{v.figure}</div>
            {v.caption && <figcaption>{v.caption}</figcaption>}
          </figure>
        )}
      </div>
      <nav className="next" aria-label="More projects">
        <a href={href(`projects/${next.slug}/`)}>
          <span className="meta">Next project</span>
          <strong>{next.slug}</strong>
          <span>{next.line}</span>
        </a>
      </nav>
    </main>
  );
}
