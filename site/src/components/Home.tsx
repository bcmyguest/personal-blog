import { href } from '../lib';
import { GROUPS, projects, type Project } from '../data/projects';
import { Contact } from './Chrome';
import { Cookie, previews, StatusLines } from './visuals';

const Item = ({ project }: { project: Project }) => (
  <li>
    <h3>
      <a href={href(`projects/${project.slug}/`)}>{project.slug}</a>
      {project.slug === 'oncebitten' && <Cookie size={28} alt="" />}
    </h3>
    <p>
      {project.note} {!project.repo && <span className="private">The code is private.</span>}
    </p>
    {previews[project.slug] && <div className="preview">{previews[project.slug]}</div>}
    {project.slug === 'powerline-claude' && (
      <div className="bar">
        <StatusLines width="wide" rows={1} />
        <StatusLines width="narrow" rows={1} />
      </div>
    )}
  </li>
);

export function Home() {
  return (
    <main id="main" className="wrap">
      <header className="split">
        <div className="intro">
          <h1>Brandon Guest</h1>
          <p>
            I build tools to make my life easier, and other people’s too if I can. This is a list of them with a short note on each. A lot of them are for
            working with coding agents, so if that’s not your thing, skip ahead to <a href="#rest">everything else</a>.
          </p>
          <Contact />
        </div>
      </header>
      {GROUPS.map((g) => (
        <section key={g.id} className="split" aria-labelledby={g.id}>
          <h2 id={g.id}>{g.title}</h2>
          <ul className={`list list-${g.id}`}>
            {projects
              .filter((p) => p.group === g.id)
              .map((p) => (
                <Item key={p.slug} project={p} />
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
