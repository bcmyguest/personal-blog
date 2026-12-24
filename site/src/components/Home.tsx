import { href } from '../lib';
import { GROUPS, projects, type Project } from '../data/projects';
import { Parts } from './Parts';
import { previews } from './visuals';

const Name = ({ project }: { project: Project }) => (
  <h3>
    <a href={href(`projects/${project.slug}/`)}>{project.slug}</a>
    {!project.repo && !project.parts && <span className="private">private</span>}
  </h3>
);

const Band = ({ project }: { project: Project }) => (
  <li className={`band tone-${project.slug}`}>
    <div className="wrap">
      <div>
        <Name project={project} />
        <p>{project.note}</p>
      </div>
      {previews[project.slug]}
    </div>
  </li>
);

const Entry = ({ project }: { project: Project }) => (
  <li>
    <Name project={project} />
    <p>{project.note}</p>
    {project.parts && <Parts links={project.parts} />}
  </li>
);

export function Home() {
  return (
    <main id="main">
      {GROUPS.map((g) => {
        const first = g.id === 'first';
        const Item = first ? Band : Entry;
        return (
          <section key={g.id} className={first ? 'bands' : 'wrap group'} aria-labelledby={g.id}>
            <h2 id={g.id} className={first ? 'sr' : undefined}>
              {g.title}
            </h2>
            <ul>
              {projects
                .filter((p) => p.group === g.id)
                .map((p) => (
                  <Item key={p.slug} project={p} />
                ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
