import { href } from '../lib';
import { projects, type Project } from '../data/projects';
import { Parts } from './Parts';
import { Cookie, visuals } from './visuals';

export function ProjectPage({ project }: { project: Project }) {
  const v = visuals[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="main" className={`tone-${project.slug}`}>
      <header className="band">
        <div className="wrap title">
          <h1>
            {project.slug}
            {project.slug === 'oncebitten' && <Cookie size={72} alt="" />}
            {!project.repo && !project.parts && <span className="private">private</span>}
          </h1>
          {(project.repo || project.links) && (
            <ul className="contact">
              {project.repo && (
                <li>
                  <a href={project.repo}>Code on GitHub</a>
                </li>
              )}
              {project.links?.map((l) => (
                <li key={l.url}>
                  <a href={l.url}>{l.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>
      <div className="wrap page">
        <div className="meta">
          <p>{project.stack}</p>
          <p>Started {project.started}</p>
        </div>
        <div className="prose">
          {project.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {project.parts && <Parts links={project.parts} />}
        </div>
        {v && (
          <figure className={`fig-${project.slug}`}>
            <div className="plate">{v.figure}</div>
            {v.caption && <figcaption>{v.caption}</figcaption>}
          </figure>
        )}
        <nav className="next" aria-label="More projects">
          <a href={href(`projects/${next.slug}/`)}>Next: {next.slug}</a>
          <a href={href()}>All projects</a>
        </nav>
      </div>
    </main>
  );
}
