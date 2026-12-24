import { href } from '../lib';
import { projects, type Project } from '../data/projects';
import { Cookie, visuals } from './visuals';

export function ProjectPage({ project }: { project: Project }) {
  const v = visuals[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="main" className="wrap split project">
      <header>
        <h1>
          {project.slug}
          {project.slug === 'oncebitten' && <Cookie size={40} alt="" />}
        </h1>
        <ul className="links">
          <li>
            {project.repo ? (
              <a href={project.repo}>{project.slug === 'templates' ? 'The repos on GitHub' : 'Code on GitHub'}</a>
            ) : (
              <span>The code is private</span>
            )}
          </li>
          {project.site && (
            <li>
              <a href={project.site.url}>{project.site.label}</a>
            </li>
          )}
        </ul>
        <p className="meta">{project.stack}</p>
        <p className="meta">Started {project.started}</p>
      </header>
      <div className="prose">
        {project.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {v && (
          <figure className={`fig-${project.slug}${v.wide ? ' wide' : ''}`}>
            {v.figure}
            {v.caption && <figcaption>{v.caption}</figcaption>}
          </figure>
        )}
        <nav className="next" aria-label="More projects">
          <p>
            Next: <a href={href(`projects/${next.slug}/`)}>{next.slug}</a>
          </p>
          <p>
            <a href={href()}>All projects</a>
          </p>
        </nav>
      </div>
    </main>
  );
}
