import { href } from '../lib';
import { GROUPS, projects, type Project } from '../data/projects';
import { site } from '../site.config.mjs';
import { Contact } from './Chrome';
import { Parts } from './Parts';
import { Cookie, previews } from './visuals';

const Preview = ({ slug }: { slug: string }) => {
  const v = previews[slug];
  return (
    v && (
      <figure className={`preview pre-${slug}${v.wide ? ' wide' : ''}`}>
        {v.figure}
        {v.caption && <figcaption>{v.caption}</figcaption>}
      </figure>
    )
  );
};

const Item = ({ project }: { project: Project }) => (
  <li>
    <h3>
      <a href={href(`projects/${project.slug}/`)}>{project.slug}</a>
      {project.slug === 'oncebitten' && <Cookie size={28} alt="" />}
      {!project.repo && !project.parts && <span className="private">private</span>}
    </h3>
    <p>{project.note}</p>
    {project.parts && <Parts links={project.parts} />}
    <Preview slug={project.slug} />
  </li>
);

export function Home() {
  return (
    <main id="main" className="wrap">
      <header className="split">
        <div className="intro">
          <h1>Brandon Guest</h1>
          <p>{site.description}</p>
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
