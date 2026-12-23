import type { ReactNode } from 'react';
import type { ImageMetadata } from 'astro';
import temmoGraph from '../assets/temmo-graph.webp';
import temmoTasks from '../assets/temmo-tasks.webp';
import temmoTeam from '../assets/temmo-team.webp';
import spMap from '../assets/switchplinth-map.webp';
import spChoice from '../assets/switchplinth-choice.webp';
import spPanel from '../assets/switchplinth-panel.webp';
import statusline from '../data/statusline.json';
import { Bars, Capture, Flow, type Line } from './primitives';

export interface Visual {
  figure: ReactNode;
  caption: ReactNode;
  /** Short version for the home page. */
  teaser?: ReactNode;
}

const SKILLS: [string, string[]][] = [
  ['Changes', ['audit-agent-diff', 'prune-code', 'port-changes', 'match-ui-to-reference', 'land-change']],
  ['Decisions and review', ['research-options', 'resolve-design-decisions', 'independent-review', 'brief-agent']],
  ['Explaining', ['sorry-what', 'show-me', 'sketch-it']],
  ['Experiments', ['plan-experiment', 'run-experiment', 'write-evidence-report']],
  ['Python', ['uv-setup', 'uv-develop', 'pre-commit-setup']],
  ['Agent workflow', ['use-template', 'agent-docs-setup', 'watchlist', 'assign-mr-reviewers', 'judge-pr', 'babysit-pr']],
  ['Rust', ['rust-setup']],
  ['Release automation', ['release-setup']],
  ['Frontend', ['react-ts-setup', 'senior-frontend-refactor']],
  ['Audits', ['security-audit', 'efficiency-audit']],
  ['Debugging', ['diagnose-failure', 'sanity-check-numbers']],
  ['Ops', ['add-ansible-role', 'debug-lemonade']],
];

const TEMPLATES: { name: string; makes: string; deps: boolean; release: boolean; pages: boolean }[] = [
  { name: 'rust-cli', makes: 'Rust command-line tool', deps: true, release: true, pages: false },
  { name: 'node-package', makes: 'npm package', deps: true, release: true, pages: false },
  { name: 'python-package', makes: 'Python package', deps: true, release: true, pages: false },
  { name: 'skills-pack', makes: 'Agent skills', deps: true, release: true, pages: false },
  { name: 'docs-site', makes: 'Documentation site', deps: true, release: false, pages: true },
];

const COMPACT_BARS = [
  { name: 'Keep everything', value: 100 },
  { name: 'Key-value task', value: 14, hot: true },
  { name: 'Log task, small', value: 32, hot: true },
  { name: 'Log task, medium', value: 10, hot: true },
  { name: 'Log task, large', value: 6, hot: true },
];

const ONCEBITTEN: Line[] = [
  { text: '$ oncebitten check', kind: 'cmd' },
  { text: 'py-utcnow: clock.py:5: use datetime.now(UTC)', kind: 'mark' },
  { text: 'exit 1', kind: 'dim' },
  { text: '' },
  { text: '# after changing datetime.utcnow() to datetime.now(UTC)', kind: 'dim' },
  { text: '$ oncebitten check', kind: 'cmd' },
  { text: 'exit 0', kind: 'dim' },
];

const SKI: Line[] = [
  { text: '$ ski why "is this 99.7% accuracy believable?"', kind: 'cmd' },
  { text: '* sanity-check-numbers   -2.164', kind: 'mark' },
  { text: '  independent-review     -2.595' },
  { text: '  write-evidence-report  -2.616' },
  { text: 'threshold -2.50', kind: 'dim' },
];

const Img = ({ src, alt, className }: { src: ImageMetadata; alt: string; className?: string }) => (
  <img src={src.src} width={src.width} height={src.height} alt={alt} className={className} decoding="async" />
);

const LazyImg = ({ src, alt }: { src: ImageMetadata; alt: string }) => (
  <img src={src.src} width={src.width} height={src.height} alt={alt} loading="lazy" decoding="async" />
);

function StatusLines({ width, rows }: { width: 'wide' | 'narrow'; rows?: number }) {
  return (
    <div className={`sl sl-${width}`}>
      {statusline[width].slice(0, rows).map((r) => (
        <div key={r.theme} className="sl-row">
          <div className="sl-name">{r.theme}</div>
          <div className="sl-bar" role="img" aria-label={`Status line in ${r.theme}: folder, model, tokens${width === 'wide' ? ', cost, time and effort' : ''}`}>
            {r.segments.map(([text, color, background], i) => (
              <span key={i} style={{ color: color ?? undefined, background: background ?? undefined }}>
                {text}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const Cells = ({ name, hit }: { name: string; hit: number }) => (
  <div className="cells-row">
    <div className="cells-name">{name}</div>
    <div className="cells" role="img" aria-label={`${hit} of 8 found`}>
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} className={i < hit ? 'hit' : 'miss'} />
      ))}
    </div>
    <div className="cells-score">{hit} of 8</div>
  </div>
);

const hindsights = (
  <div className="cellset">
    <Cells name="Hindsight memory alone" hit={6} />
    <Cells name="Hindsight plus source search" hit={8} />
  </div>
);

const Has = ({ yes }: { yes: boolean }) => (
  <td>
    <span className={yes ? 'hit' : 'miss'} aria-hidden="true" />
    <span className="sr">{yes ? 'Yes' : 'No'}</span>
  </td>
);

export const visuals: Record<string, Visual> = {
  oncebitten: {
    figure: <Capture lines={ONCEBITTEN} label="Terminal output of oncebitten check, before and after the fix" />,
    caption: 'Real output from oncebitten 0.8.2 in a small test repo. The rule catches a banned call, the check fails, and the push stops. The exit codes are written in.',
    teaser: <Capture lines={ONCEBITTEN.slice(0, 3)} label="oncebitten check reports a banned call and exits 1" />,
  },
  'assisted-by': {
    figure: (
      <Capture
        label="Terminal output of the commit hook blocking a commit"
        lines={[
          { text: '$ git commit -m "fix: retry on 503"', kind: 'cmd' },
          { text: 'Commit blocked by git-attribution guard (kernel attribution policy):' },
          { text: '  - missing `Assisted-by: Claude:<model-id>` trailer', kind: 'mark' },
          { text: '' },
          { text: '# the agent adds the line and tries again', kind: 'dim' },
          { text: '$ git commit -m "fix: retry on 503" -m "Assisted-by: Claude:claude-opus-4-8"', kind: 'cmd' },
          { text: 'exit 0', kind: 'dim' },
        ]}
      />
    ),
    caption: 'Real output from the hook, trimmed to the reason. The hook also prints the line to add.',
  },
  huddle: {
    figure: (
      <Capture
        label="What huddle adds to the frontend agent's prompt"
        lines={[
          { text: '# added to the frontend agent’s next prompt', kind: 'dim' },
          { text: 'NEW huddle updates relevant to you in room "shop":' },
          { text: '• ⚠ backend/contract: changed openapi.yaml (api surface) — re-check your assumptions about it.', kind: 'mark' },
          { text: '• backend/plan: Add POST /orders and return the order id' },
          { text: '• ⚠ backend is also editing openapi.yaml — coordinate before you both change it.' },
        ]}
      />
    ),
    caption: 'Real output from two agents in a test repo called shop, with the timestamps removed.',
    teaser: (
      <Capture
        label="A huddle update shown to the frontend agent"
        lines={[
          { text: 'NEW huddle updates relevant to you in room "shop":' },
          { text: '• backend/plan: Add POST /orders and return the order id', kind: 'mark' },
        ]}
      />
    ),
  },
  'skill-injector': {
    figure: (
      <Capture
        label="Terminal output of ski why for two prompts"
        lines={[
          ...SKI,
          { text: '' },
          { text: '$ ski why "what time is the meeting tomorrow"', kind: 'cmd' },
          { text: '  brief-agent            -3.140' },
          { text: 'threshold -2.50', kind: 'dim' },
        ]}
      />
    ),
    caption: 'Real scores from ski 0.9.0 over my 34 public skills, trimmed to the top results. The first prompt gets one skill. The second gets none, because nothing passes the cutoff.',
    teaser: <Capture lines={SKI} label="ski picks sanity-check-numbers for a question about accuracy" />,
  },
  'personal-skills': {
    figure: (
      <dl className="catalog">
        {SKILLS.map(([group, names]) => (
          <div key={group}>
            <dt>{group}</dt>
            {names.map((n) => (
              <dd key={n}>
                <a href={`https://github.com/bcmyguest/personal-skills/tree/main/skills/${n}`}>{n}</a>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    ),
    caption: 'All 34 skills, grouped as in the repo. Each name links to its folder.',
  },
  'powerline-claude': {
    figure: (
      <>
        <StatusLines width="wide" />
        <StatusLines width="narrow" />
      </>
    ),
    caption: 'Output of the program for one sample session in four themes, drawn with its own colours. On a narrow screen you see its 36-column output, which drops the segments that do not fit.',
    teaser: <StatusLines width="narrow" rows={3} />,
  },
  temmo: {
    figure: (
      <div className="phones">
        <Img src={temmoTasks} alt="Tasks screen in temmo. A card asks: Should C clear only the last entry, or everything? Two buttons offer the answers." />
        <Img src={temmoTeam} alt="Teams screen in temmo. A graph shows work passing from lead to implementer to reviewer, with the implementer active." />
      </div>
    ),
    caption: 'The phone app on a demo project. First: an agent asks a question and waits for your answer; the outline was added to the screenshot. Second: a team of three at work.',
    teaser: <LazyImg src={temmoGraph} alt="Team graph in temmo: lead, implementer and reviewer, with the implementer active" />,
  },
  wteam: {
    figure: (
      <>
        <Flow
          label="How a ticket moves through wteam"
          steps={[
            { title: 'Orchestrator', detail: 'Hands out the next planned ticket', then: 'dispatch' },
            { title: 'Worker', detail: 'Writes the code and submits it', hot: true, then: 'submit', back: 'fail, with findings' },
            { title: 'Reviewer', detail: 'A separate agent checks the work', hot: true, then: 'pass' },
            { title: 'Commit', detail: 'One per ticket' },
          ]}
        />
        <Capture
          label="Ticket list at the end of a recorded wteam run"
          lines={[
            { text: 'wteam · tickets', kind: 'dim' },
            { text: '✓ 01  Tracer bullet  [done]  reviewer.1' },
            { text: '✓ 02  Parser         [done]  reviewer.1' },
            { text: '✓ 03  Renderer       [done]  reviewer.2' },
            { text: '✓ 04  CLI glue       [done]  reviewer.1' },
          ]}
        />
      </>
    ),
    caption: 'Top: the default team, as wteam graph describes it. Bottom: the ticket list at the end of the demo run in the repo, with two pairs.',
    teaser: (
      <Capture
        label="Ticket list at the end of a recorded wteam run"
        lines={[
          { text: 'wteam · tickets', kind: 'dim' },
          { text: '✓ 01  Tracer bullet  [done]' },
          { text: '✓ 02  Parser         [done]' },
          { text: '✓ 03  Renderer       [done]' },
          { text: '✓ 04  CLI glue       [done]' },
        ]}
      />
    ),
  },
  'smarter-compact': {
    figure: (
      <>
        <p className="fig-title">Cost of the same task, as a share of keeping everything in the prompt</p>
        <Bars rows={COMPACT_BARS} label="Cost relative to keeping everything" />
      </>
    ),
    caption: (
      <>
        ContextBench with Claude Haiku 5.5 on smarter-compact 0.9.0, 9 November 2026, two or three runs per size. The average is 85% lower. The tasks are synthetic; see the{' '}
        <a href="https://bcmyguest.github.io/smarter-compact/benchmarks/">full tables</a>.
      </>
    ),
    teaser: (
      <>
        <p className="fig-title">Benchmark cost, as a share of keeping everything</p>
        <Bars rows={[COMPACT_BARS[0], COMPACT_BARS[2], COMPACT_BARS[4]]} label="Benchmark cost relative to keeping everything" />
      </>
    ),
  },
  'opencode-clm': {
    figure: (
      <Flow
        label="What happens before each model request"
        steps={[
          { title: 'OpenCode session', detail: 'The stored conversation. It never changes.', then: 'copied to a file' },
          { title: 'LIVE_CONTEXT.md', detail: 'The model shortens, deletes or rewrites parts of it with its normal tools.', hot: true, then: 'checked by the plugin' },
          { title: 'Next model request', detail: 'Sends the edited version instead of the full history.' },
        ]}
      />
    ),
    caption: 'What the plugin does before each request. Yellow marks the step it adds.',
  },
  openmem: {
    figure: (
      <Flow
        label="How openmem connects sources, memory and agents"
        steps={[
          { title: 'Your sources', detail: 'Git repos, Obsidian vaults, notes, papers, bookmarks, feeds', then: 'indexed' },
          { title: 'One memory provider', detail: 'Hindsight by default, or mem0, or Cognee', hot: true, then: 'recalled and added to through MCP tools' },
          { title: 'Your coding agents', detail: 'Claude Code, Codex, Cursor, OpenCode. Hooks recall when a session starts and save when it ends.' },
        ]}
      />
    ),
    caption: 'You can swap the yellow part without changing the agents or the sources.',
  },
  baton: {
    figure: (
      <Flow
        label="How baton passes a session on"
        steps={[
          { title: 'Session one runs out of time', detail: 'You run handoff.', then: 'writes' },
          {
            title: 'The handoff file',
            hot: true,
            detail: (
              <ul>
                {['Goal', 'Status', 'Confirmed facts', 'Ruled out', 'Blockers', 'Next steps', 'Commands to reproduce it', 'Constraints'].map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ),
            then: 'read by pickup',
          },
          { title: 'Session two', detail: 'States the next goal, asks you to confirm, and continues.' },
        ]}
      />
    ),
    caption: 'The headings are the ones in the handoff template. “Ruled out” stops the next session from testing the same dead ends.',
  },
  switchplinth: {
    figure: (
      <div className="wide-shot">
        <Img className="only-wide" src={spMap} alt="switchplinth map of a food delivery system. A side panel swaps Apache Kafka for Amazon SQS and lists what changes, with links to the source passage." />
        <Img className="only-narrow" src={spPanel} alt="switchplinth What-if panel: Amazon SQS is selected instead of Apache Kafka for event delivery, with a link to the source passage." />
      </div>
    ),
    caption: 'The What-if view on the food delivery demo that ships with the repo. The panel tries Amazon SQS in place of Kafka: 6 changes, 1 decision affected.',
    teaser: <LazyImg src={spChoice} alt="switchplinth What-if panel trying Amazon SQS in place of Apache Kafka" />,
  },
  'hindsights-benchmark': {
    figure: (
      <>
        <p className="fig-title">Test questions where the right source passage was opened</p>
        {hindsights}
      </>
    ),
    caption: 'From the published reports. Each square is one test question. The squares show the totals, not which question missed.',
  },
  templates: {
    figure: (
      <table className="matrix">
        <thead>
          <tr>
            <th scope="col">Template</th>
            <th scope="col">CI</th>
            <th scope="col">Updates</th>
            <th scope="col">Releases</th>
            <th scope="col">Site</th>
          </tr>
        </thead>
        <tbody>
          {TEMPLATES.map((t) => (
            <tr key={t.name}>
              <th scope="row">
                <a href={`https://github.com/bcmyguest/template-${t.name}`}>{t.name}</a>
                <small>{t.makes}</small>
              </th>
              <Has yes />
              <Has yes={t.deps} />
              <Has yes={t.release} />
              <Has yes={t.pages} />
            </tr>
          ))}
        </tbody>
      </table>
    ),
    caption: 'What each template ships: CI with commit hooks, dependency updates, a release workflow, a site deploy. A filled square means it is included. Names link to the repos.',
  },
};
