import type { ReactNode } from 'react';
import type { ImageMetadata } from 'astro';
import calendar from '../assets/calendar.webp';
import calendarMonth from '../assets/calendar-month.webp';
import map from '../assets/map.webp';
import mapCard from '../assets/map-card.webp';
import mapDetail from '../assets/map-detail.webp';
import nvim from '../assets/nvim.webp';
import nvimFind from '../assets/nvim-find.webp';
import temmoAllowed from '../assets/temmo-allowed.webp';
import temmoAsk from '../assets/temmo-ask.webp';
import temmoCard from '../assets/temmo-card.webp';
import onceDark from '../assets/oncebitten-dark.svg';
import onceLight from '../assets/oncebitten.svg';
import spCard from '../assets/switchplinth-card.webp';
import spChoice from '../assets/switchplinth-choice.webp';
import statusline from '../data/statusline.json';
import { Bars, Capture, Chain, Flow, type Line } from './primitives';

export interface Visual {
  figure: ReactNode;
  caption: ReactNode;
  /** Short version for the home page. */
  teaser: ReactNode;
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

const PICKS = [
  ['Check a diff', 'audit-agent-diff'],
  ['Find a cause', 'diagnose-failure'],
  ['Test an idea', 'plan-experiment'],
  ['Get a second opinion', 'independent-review'],
];

const TEMPLATES: { name: string; makes: string; deps: boolean; release: boolean; pages: boolean }[] = [
  { name: 'rust-cli', makes: 'Rust command-line tool', deps: true, release: true, pages: false },
  { name: 'node-package', makes: 'npm package', deps: true, release: true, pages: false },
  { name: 'python-package', makes: 'Python package', deps: true, release: true, pages: false },
  { name: 'skills-pack', makes: 'Agent skills', deps: true, release: true, pages: false },
  { name: 'docs-site', makes: 'Documentation site', deps: true, release: false, pages: true },
];

const PLAYBOOKS = [
  ['nvim.yml', 'Editor, shell and command-line tools'],
  ['coding.yml', 'Docker and coding tools'],
  ['ai-inference.yml', 'Local AI models and a chat page'],
  ['personal.yml', 'A script that picks the kernel to boot'],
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

const Img = ({ src, alt, first }: { src: ImageMetadata; alt: string; first?: boolean }) => (
  <img src={src.src} width={src.width} height={src.height} alt={alt} decoding="async" fetchPriority={first ? 'high' : undefined} />
);

const Logo = ({ light, dark, alt }: { light: ImageMetadata; dark: ImageMetadata; alt: string }) => (
  <div className="logo">
    <img className="on-light" src={light.src} width={96} height={96} alt={alt} />
    <img className="on-dark" src={dark.src} width={96} height={96} alt={alt} />
  </div>
);

/** A wide picture that swaps for a closer one on a phone, so its text stays readable. */
const WideImg = ({ src, near, alt }: { src: ImageMetadata; near: ImageMetadata; alt: string }) => (
  <a href={src.src}>
    <picture>
      <source media="(max-width: 760px)" srcSet={near.src} width={near.width} height={near.height} />
      <Img src={src} alt={alt} />
    </picture>
    <span className="sr">Open the wide picture</span>
  </a>
);

const FullSize = (props: { src: ImageMetadata; alt: string }) => (
  <a href={props.src.src}>
    <Img {...props} />
    <span className="sr">Open at full size</span>
  </a>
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

const oncebitten = (
  <>
    <Logo light={onceLight} dark={onceDark} alt="oncebitten logo: a cookie with a bite taken out" />
    <Capture lines={ONCEBITTEN} label="Terminal output of oncebitten check, before and after the fix" />
  </>
);

export const visuals: Record<string, Visual> = {
  oncebitten: {
    figure: oncebitten,
    caption: 'Real output from oncebitten 0.8.2 in a small test repo. The rule catches a banned call and the check fails, which stops a push. The comment and exit codes are written in.',
    teaser: oncebitten,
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
    caption: 'Real output from the hook, trimmed to the reason. The comment and exit code are written in. The hook also prints the line to add.',
    teaser: (
      <Capture
        label="The commit hook blocks a commit that does not credit the AI"
        lines={[
          { text: '$ git commit -m "fix: retry on 503"', kind: 'cmd' },
          { text: 'Commit blocked by git-attribution guard (kernel attribution policy):' },
          { text: '  - missing `Assisted-by: Claude:<model-id>` trailer', kind: 'mark' },
        ]}
      />
    ),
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
    caption: 'Real output from two agents in a test repo called shop, with the timestamps removed. The first line is a note.',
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
    caption: 'Real scores from ski 0.9.0 over my 34 public skills, trimmed to the top results. Higher is better. The first prompt gets one skill. The second gets none, because nothing passes the cutoff.',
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
    teaser: (
      <dl className="picks">
        {PICKS.map(([job, names]) => (
          <div key={job}>
            <dt>{job}</dt>
            <dd>{names}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  'powerline-claude': {
    figure: (
      <>
        <StatusLines width="wide" />
        <StatusLines width="narrow" />
      </>
    ),
    caption: 'Output of the program for one sample session in four themes, drawn with its own colours. On a narrow screen you see its 36-column output, which drops the segments that do not fit.',
    teaser: (
      <>
        <StatusLines width="wide" rows={3} />
        <StatusLines width="narrow" rows={3} />
        <p className="sl-note">In a narrow terminal like this one, cost and time are dropped.</p>
      </>
    ),
  },
  temmo: {
    figure: (
      <div className="phones">
        <FullSize src={temmoAsk} alt="Chat in temmo on a phone. The agent has written an export and asks for permission to run npm test. The card has an Allow and a Deny button." />
        <FullSize src={temmoAllowed} alt="The same chat after Allow: the card is marked answered and reads Answer sent, waiting for the agent." />
      </div>
    ),
    caption: 'The phone app, with a made-up project. First: the agent asks to run the tests. Second: you tapped Allow, and the answer is on its way back.',
    teaser: <Img src={temmoCard} alt="A coding agent asks on the phone for permission to run npm test, with an Allow and a Deny button." first />,
  },
  config: {
    figure: (
      <>
        <WideImg src={nvim} near={nvimFind} alt="Neovim with this setup: the list of language servers it installs, with syntax colours and a status line, or the file finder on a small screen." />
        <dl className="picks playbooks">
          {PLAYBOOKS.map(([name, does]) => (
            <div key={name}>
              <dt>{does}</dt>
              <dd>{name}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
    caption: 'Neovim running this setup on the repo itself, drawn from the terminal’s own output. Below it, four of the playbooks and what they install.',
    teaser: <LazyImg src={nvimFind} alt="The file finder in Neovim, searching this repo for plugins/lsp" />,
  },
  'local-bnb': {
    figure: <WideImg src={calendar} near={calendarMonth} alt="Booking calendar. Red days with a line through them are Airbnb bookings, blue days are private ones." />,
    caption: 'The calendar with the repo’s sample bookings. Red days come from the Airbnb file, blue days from the owner’s own.',
    teaser: <LazyImg src={calendarMonth} alt="May 2026 in the calendar: red days are Airbnb bookings, blue days are private ones" />,
  },
  'openlayers-poc': {
    figure: <WideImg src={map} near={mapDetail} alt="Map of the Texas coast around Houston. Blue squares are observed areas and coloured dots are sites, such as wells and pipeline junctions." />,
    caption: (
      <>
        The map running with the small generated sample. Squares are observed areas, dots are sites. No emissions fall in this view. Map data ©{' '}
        <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors.
      </>
    ),
    teaser: (
      <>
        <LazyImg src={mapCard} alt="Map around Houston with blue squares for observed areas and coloured dots for sites" />
        <p className="credit">Map data © OpenStreetMap contributors</p>
      </>
    ),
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
          { text: '✓ 01  Tracer bullet  reviewer.1' },
          { text: '✓ 02  Parser         reviewer.1' },
          { text: '✓ 03  Renderer       reviewer.2' },
          { text: '✓ 04  CLI glue       reviewer.1' },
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
    teaser: (
      <Chain
        label="What happens before each model request"
        steps={[
          { title: 'Stored session', detail: 'Never changes' },
          { title: 'A copy in a file', detail: 'The model edits it', hot: true },
          { title: 'Next request', detail: 'Sends the edited copy' },
        ]}
      />
    ),
  },
  openmem: {
    figure: (
      <Flow
        label="How openmem connects sources, memory and agents"
        steps={[
          { title: 'Your sources', detail: 'Git repos, Obsidian vaults, notes, papers, bookmarks, feeds', then: 'indexed' },
          { title: 'One memory provider', detail: 'Hindsight by default, or mem0, or Cognee', hot: true, then: 'recalled', back: 'saved' },
          { title: 'Your coding agents', detail: 'Claude Code, Codex, Cursor, OpenCode. Hooks recall when a session starts and save when it ends.' },
        ]}
      />
    ),
    caption: 'You can swap the yellow part without changing the agents or the sources.',
    teaser: (
      <Chain
        label="How openmem connects sources, memory and agents"
        steps={[
          { title: 'Your sources', detail: 'Repos, notes, papers' },
          { title: 'One memory', detail: 'Swap the provider', hot: true },
          { title: 'Your agents', detail: 'Recall and save' },
        ]}
      />
    ),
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
    caption: 'These are the parts of the handoff template, two of them reworded. “Ruled out” stops the next session from testing the same dead ends.',
    teaser: (
      <Chain
        label="How baton passes a session on"
        steps={[
          { title: 'Session one', detail: 'Runs out of time' },
          { title: 'Handoff file', detail: 'Facts, ruled out, next step', hot: true },
          { title: 'Session two', detail: 'Picks it up' },
        ]}
      />
    ),
  },
  switchplinth: {
    figure: (
      <div className="narrow-shot">
        <Img src={spChoice} alt="switchplinth What-if panel: Apache Kafka is not selected and Amazon SQS is selected for event delivery, each with a link to its source passage." />
      </div>
    ),
    caption: 'Part of the What-if panel, on the food delivery demo that ships with the repo. Trying Amazon SQS in place of Kafka makes 6 changes to the map and affects 1 decision.',
    teaser: <LazyImg src={spCard} alt="switchplinth What-if panel: Amazon SQS is selected for event delivery, with its trade-offs and a link to the source passage." />,
  },
  'hindsights-benchmark': {
    figure: (
      <>
        <p className="fig-title">Test questions where the right source passage was opened</p>
        {hindsights}
      </>
    ),
    teaser: (
      <>
        <p className="fig-title">Questions where the right source was opened</p>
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
    teaser: (
      <dl className="picks">
        {TEMPLATES.map((t) => (
          <div key={t.name}>
            <dt>{t.makes}</dt>
            <dd>{t.name}</dd>
          </div>
        ))}
      </dl>
    ),
    caption: 'What each template ships: CI with commit hooks, dependency updates, a release workflow, a site deploy. A filled square means it is included. Names link to the repos.',
  },
};
