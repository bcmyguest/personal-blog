import { href } from '../lib';
import { GROUPS, projects, type Project } from '../data/projects';
import { Contact } from './Chrome';
import { visuals } from './visuals';

const Name = ({ project }: { project: Project }) => (
  <h3>
    <a href={href(`projects/${project.slug}/`)}>{project.slug}</a>
  </h3>
);

const Pictured = ({ project }: { project: Project }) => (
  <li className="entry">
    <div className="entry-text">
      <Name project={project} />
      <p>
        {project.line} {!project.repo && 'Code is private.'}
      </p>
    </div>
    <div className={`fig teaser teaser-${project.slug}`}>{visuals[project.slug].teaser}</div>
  </li>
);

const Summary = ({ project }: { project: Project }) => (
  <li className="row">
    <Name project={project} />
    <p>
      {project.line} {project.use} {!project.repo && 'Code is private.'}
    </p>
  </li>
);

export function Home() {
  return (
    <main id="main" className="wrap">
      <header className="intro">
        <h1>If something annoys me twice, I build a tool for it.</h1>
        <p className="lead">Then I share it, so it can save you the trouble too. Most of the code is public.</p>
        <Contact />
      </header>
      {GROUPS.map((g) => (
        <section key={g.id} className={g.id === 'first' ? 'group pictured' : 'group'} aria-labelledby={g.id}>
          <h2 id={g.id}>{g.title}</h2>
          <ul>
            {projects
              .filter((p) => p.group === g.id)
              .map((p) => (visuals[p.slug] ? <Pictured key={p.slug} project={p} /> : <Summary key={p.slug} project={p} />))}
          </ul>
        </section>
      ))}
    </main>
  );
}
