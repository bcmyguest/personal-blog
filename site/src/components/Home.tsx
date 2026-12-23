import { href } from '../lib';
import { MOMENTS, bySlug, projects, type Project } from '../data/projects';
import { visuals } from './visuals';

const NEWEST = ['oncebitten', 'temmo', 'smarter-compact', 'templates'];

function Entry({ project }: { project: Project }) {
  const teaser = visuals[project.slug].teaser;
  return (
    <li className={teaser ? 'entry has-fig' : 'entry'}>
      <div className="entry-text">
        <h3>
          <a href={href(`projects/${project.slug}/`)}>{project.slug}</a>
        </h3>
        <p>{project.line}</p>
        <p className="meta">
          {project.stack}. Started {project.started}.
        </p>
      </div>
      {teaser && <div className="fig teaser">{teaser}</div>}
    </li>
  );
}

export function Home() {
  return (
    <main id="main" className="wrap">
      <header className="intro">
        <h1>
          I build tools for coding&nbsp;agents.
        </h1>
        <p className="lead">They are open source. Most of them step in at one moment of an agent’s session, so the list follows a session from start to push. In the pictures, <mark>yellow</mark> marks the tool’s own part.</p>
        <p className="newest">
          Newest:{' '}
          {NEWEST.map((s) => (
            <a key={s} href={href(`projects/${s}/`)}>
              {bySlug(s).slug}
            </a>
          ))}
        </p>
      </header>
      {MOMENTS.map((m) => (
        <section key={m.id} className={m.id === 'outside' ? 'moment last' : 'moment'} aria-labelledby={m.id}>
          <h2 id={m.id}>{m.title}</h2>
          <ul className="entries">
            {projects
              .filter((p) => p.moment === m.id)
              .map((p) => (
                <Entry key={p.slug} project={p} />
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
