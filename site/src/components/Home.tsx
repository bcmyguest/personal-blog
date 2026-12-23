import { href } from '../lib';
import { GROUPS, bySlug, projects, type Project } from '../data/projects';
import { visuals } from './visuals';

const FIRST = ['temmo', 'oncebitten'];

const Entry = ({ project }: { project: Project }) => (
  <li className="entry">
    <div className="entry-text">
      <h3>
        <a href={href(`projects/${project.slug}/`)}>{project.slug}</a>
      </h3>
      <p>{project.line}</p>
    </div>
    <div className={`fig teaser teaser-${project.slug}`}>{visuals[project.slug].teaser}</div>
  </li>
);

export function Home() {
  return (
    <main id="main" className="wrap">
      <header className="intro">
        <h1>I build tools to make my life easier.</h1>
        <p className="lead">Some set up a computer, some draw a map or check a source, and many work with coding agents. All the code is public.</p>
      </header>
      <section className="group pair" aria-labelledby="first">
        <h2 id="first">Start with these</h2>
        <ul>
          {FIRST.map(bySlug).map((p) => (
            <Entry key={p.slug} project={p} />
          ))}
        </ul>
      </section>
      {GROUPS.map((g) => (
        <section key={g.id} className={g.id === 'agents' ? 'group pair' : 'group'} aria-labelledby={g.id}>
          <h2 id={g.id}>{g.title}</h2>
          <ul>
            {projects
              .filter((p) => p.group === g.id && !FIRST.includes(p.slug))
              .map((p) => (
                <Entry key={p.slug} project={p} />
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
