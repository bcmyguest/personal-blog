import { href } from '../lib';
import { GROUPS, projects, type Project } from '../data/projects';
import { site } from '../site.config.mjs';
import { Contact } from './Chrome';
import { Parts } from './Parts';
import { previews } from './visuals';

const Item = ({ project }: { project: Project }) => {
  const v = previews[project.slug];
  return (
    <li className={`item item-${project.slug}${v ? ' shown' : ''}${v?.wide ? ' full' : ''}`}>
      <h3>
        <a href={href(`projects/${project.slug}/`)}>{project.slug}</a>
        {!project.repo && !project.parts && <span className="private">private</span>}
      </h3>
      <div className="note">
        <p>{project.note}</p>
        {project.parts && <Parts links={project.parts} />}
      </div>
      {v && <div className="plate">{v.figure}</div>}
    </li>
  );
};

export function Home() {
  return (
    <main id="main">
      <header className="band">
        <div className="wrap intro">
          <h1>Brandon Guest</h1>
          <p>{site.description}</p>
          <Contact />
        </div>
      </header>
      {GROUPS.map((g) => {
        const all = projects.filter((p) => p.group === g.id);
        return (
          <section key={g.id} className={`wrap group group-${g.id}`} aria-labelledby={g.id}>
            <h2 id={g.id}>{g.title}</h2>
            <ul>
              {/* The ones with a picture come first, then the rest as a plain list. */}
              {[...all.filter((p) => previews[p.slug]), ...all.filter((p) => !previews[p.slug])].map((p) => (
                <Item key={p.slug} project={p} />
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
