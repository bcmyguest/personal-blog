export type Group = 'first' | 'agents' | 'setup' | 'ideas';

export interface Project {
  slug: string;
  /** One sentence for lists, link previews and the page's lead. */
  line: string;
  group: Group;
  stack: string;
  started: string;
  /** Absent when the code is private. */
  repo?: string;
  site?: { label: string; url: string };
  /** When to use it: follows the line on the home page of a project without a picture. */
  use?: string;
  body: string[];
  /** Limits and credits the reader should know before trying it. */
  note?: string;
}

const gh = (name: string) => `https://github.com/bcmyguest/${name}`;
const pages = (name: string) => ({ label: 'Documentation', url: `https://bcmyguest.github.io/${name}/` });

export const GROUPS: { id: Group; title: string }[] = [
  { id: 'first', title: 'Start with these' },
  { id: 'agents', title: 'Working with coding agents' },
  { id: 'setup', title: 'Setting up machines and repos' },
  { id: 'ideas', title: 'Testing ideas' },
];

export const projects: Project[] = [
  {
    slug: 'temmo',
    line: 'Steers coding agents on your own machine from your phone.',
    group: 'first',
    stack: 'TypeScript, JavaScript, React, Next.js, Postgres',
    started: 'November 2026',
    repo: gh('temmo'),
    site: pages('temmo'),
    body: [
      'Agents stop to ask questions and wait for approval. If you have left your desk, they wait until you are back.',
      'temmo runs Claude Code, Codex, OpenCode and other agents on your machine and gives you a phone app for them. You watch each tool call, answer questions, approve commands and merge the result. Agents can also work as a team, with a lead, an implementer and a reviewer.',
      'Sessions you start from the phone run in an NVIDIA OpenShell sandbox. Messages stay on your machine and your private network.',
    ],
    note: 'The host must run Linux for now.',
  },
  {
    slug: 'oncebitten',
    line: 'Turns a correction into a rule that acts in your agent and at git push.',
    group: 'first',
    stack: 'Rust',
    started: 'November 2026',
    repo: gh('oncebitten'),
    site: { label: 'oncebitten.dev', url: 'https://oncebitten.dev/' },
    body: [
      'You correct an agent, and a later session makes the same mistake again.',
      'oncebitten records corrections, reverts and failing tests on your machine. When the same mistake appears in two sessions, or you state a rule once, it proposes a rule. You approve it, and the rule then acts through the agent’s hooks, at git push and in CI.',
      'In the agent, a rule can refuse a command before it runs or report a bad edit right after it is made. At git push, a bad edit stops the push.',
      'It captures from Claude Code, Codex, Copilot, Cursor, OpenCode and Pi.',
    ],
    note: 'Pre-alpha: it works, but expect changes.',
  },
  {
    slug: 'local-bnb',
    line: 'A one-page site for a rental, with one calendar for all its bookings.',
    group: 'first',
    stack: 'TypeScript, React, MUI, OpenLayers',
    started: 'March 2026',
    repo: gh('local-bnb'),
    body: [
      'A place listed on Airbnb can also have bookings that Airbnb does not know about, and a visitor has to see both.',
      'The page reads two calendar files, one exported from Airbnb and one kept by the owner, and draws them as one calendar. A photo gallery and a map of the area complete the page.',
      'There is no server or database. It is a static site.',
    ],
    note: 'The calendar files in the repo are sample data.',
  },
  {
    slug: 'HAL-Predictor',
    line: 'Forecasts every NFL game of the week, then learns from the results.',
    group: 'first',
    stack: 'Python, Streamlit, Docker',
    started: 'September 2017',
    body: [
      'A forecast can look good in hindsight because the model has already seen the answers. HAL only ever learns from games that are over.',
      'It rates each team’s attack and defence, predicts the next game, and adjusts the ratings when the score is in. Testing works the same way: past seasons are replayed in order, and each game is predicted before its result is used.',
      'A private website shows the win chance and projected score of every game next to the betting line. An email with the weekend’s picks goes out on Sunday morning.',
      'Replaying 2018 to 2024, the basic HAL model picked about 63.8% of winners. A plain Elo rating picked about 63.1%. Those are test figures for one simple model, not a way to beat the betting line.',
    ],
  },
  {
    slug: 'openlayers-poc',
    line: 'Shows emission sites and observed areas on one map.',
    group: 'first',
    stack: 'TypeScript, React, OpenLayers, Redux',
    started: 'August 2025',
    repo: gh('openlayers-poc'),
    body: [
      'A table of emission readings does not show where they are. This puts them on a map.',
      'The map has three layers you can switch on and off: observed areas, sites and emissions. Sites close together merge into one marker until you zoom in, and a click on a marker opens its details.',
      'A script generates the data: a small sample to start with, or a full set of 500,000 observations and 50,000 sites.',
    ],
    note: 'A proof of concept, vibe coded, with made-up data only.',
  },
  {
    slug: 'switchplinth',
    line: 'Maps the decisions in your design docs and shows what the other choice would change.',
    group: 'first',
    stack: 'Python, TypeScript, Qdrant, SQLite',
    started: 'October 2026',
    repo: gh('switchplinth'),
    site: pages('switchplinth'),
    body: [
      'Design documents say why a system uses Kafka. They rarely show what would change if it used something else.',
      'switchplinth reads the decision records and design notes already in your repo. It builds a map of the components and the decisions behind them, and links every claim to the passage it came from. Switch an option and the map shows the difference, without touching your documents.',
      'It runs on your machine and also serves the results to agents through MCP.',
    ],
    note: 'Work in progress. The demo uses a tuned mock extractor; extraction with a local model has only been tested on small samples.',
  },
  {
    slug: 'powerline-claude',
    line: 'Puts model, context, cost and time in a status line for Claude Code.',
    group: 'first',
    stack: 'Rust',
    started: 'July 2026',
    repo: gh('powerline-claude'),
    body: [
      'Claude Code passes details about the session to a status line command as JSON. powerline-claude turns them into one coloured bar.',
      'You choose the segments, their order and the theme, or write your own theme in YAML. On a narrow terminal it shortens the path and drops segments that do not fit. It is a single Rust binary for Linux and macOS.',
    ],
    note: 'Inspired by starship-claude and powerline-go.',
  },
  {
    slug: 'wteam',
    line: 'Runs planned tickets through pairs of agents: one builds, one reviews.',
    group: 'agents',
    stack: 'Rust',
    started: 'October 2026',
    repo: gh('wteam'),
    site: pages('wteam'),
    use: 'Use it when a second look matters more than the lowest cost.',
    body: [
      'An agent that reviews its own work gets no second opinion. wteam gives each ticket to a worker and sends the result to a separate reviewer.',
      'A failed review goes back to the worker with the findings. A passed ticket becomes a commit. Several pairs can run at once, and the messages between them are append-only files you can read.',
      'It does not aim for the lowest cost. In its own benchmark of 34 small exercises, four Haiku worker pairs with Sonnet reviewers passed 28 for $12.23, and a single Sonnet session passed 27 for $0.79. wteam is for work where the review matters more.',
    ],
  },
  {
    slug: 'huddle',
    line: 'Shows agents working in the same repo what the others are about to change.',
    group: 'agents',
    stack: 'Shell, TypeScript',
    started: 'June 2026',
    repo: gh('huddle'),
    use: 'Use it when one agent works on the frontend while another changes the API behind it.',
    body: [
      'Run one agent on the frontend and another on the backend, and neither knows that the other is changing the API between them.',
      'huddle keeps one board per repo as plain files. Editor hooks post an agent’s approved plan and any edit to a shared file, such as an API schema or a migration. Other agents get the new entries with their next prompt, so no agent has to remember to check.',
      'It works for Claude Code and OpenCode, and between the two. There is no server or background process.',
    ],
  },
  {
    slug: 'openmem',
    line: 'Gives coding agents a memory they share, with a provider you can swap.',
    group: 'agents',
    stack: 'JavaScript, Python, Docker',
    started: 'October 2026',
    repo: gh('openmem'),
    site: pages('openmem'),
    use: 'Use it when you keep telling a new session what you decided in the last one.',
    body: [
      'A new session knows nothing about the last one. What you decided yesterday sits in a repo, a note or a chat the agent cannot see.',
      'openmem indexes those sources into one memory provider: Hindsight by default, or mem0 or Cognee. Claude Code, Codex, Cursor and OpenCode then recall and add memories through the same MCP tools, and hooks recall at the start of a session and save at the end.',
      'A setup wizard installs the stack. Switching provider does not move your data by itself; an export and import does.',
    ],
  },
  {
    slug: 'baton',
    line: 'Hands an unfinished debugging session to the next one.',
    group: 'agents',
    stack: 'Agent skills in Markdown',
    started: 'June 2026',
    repo: gh('baton'),
    use: 'Use it when a long hunt for a bug has to stop, so the next session does not test the same dead ends again.',
    body: [
      'When a long debugging session ends without a fix, the next one starts from zero and tests the same dead ends again.',
      'baton is two agent skills. handoff writes down what is true now: confirmed facts, ideas already ruled out, and the next step. pickup reads the latest handoff, states the next goal, asks you to confirm, and carries on.',
      'Both are plain SKILL.md files that Claude Code, Codex and OpenCode can read.',
    ],
  },
  {
    slug: 'smarter-compact',
    line: 'Moves old turns out of the prompt and into a store the agent can search.',
    group: 'agents',
    stack: 'JavaScript, Python, SQLite',
    started: 'November 2026',
    repo: gh('smarter-compact'),
    site: pages('smarter-compact'),
    use: 'Use it when a session outgrows its limit and a summary would lose the details.',
    body: [
      'Every request in a long session sends the whole conversation again. The usual fix is a summary, which loses the details.',
      'smarter-compact saves every message in a local SQLite store. When the prompt reaches your limit, the oldest turns leave it and a pointer takes their place. The agent searches the store when it needs a detail back. The cut stays in the same place on later requests, so the prompt cache keeps working.',
      'It trims for Claude Code, Codex, OpenCode and Pi.',
    ],
  },
  {
    slug: 'opencode-clm',
    line: 'Lets an OpenCode agent edit its own context as a file.',
    group: 'agents',
    stack: 'TypeScript',
    started: 'October 2026',
    repo: gh('opencode-clm'),
    use: 'Before each request the model can shorten, delete or rewrite parts of the conversation. Try it if you want the agent to choose what it forgets.',
    body: [
      'Most tools decide for the agent what to drop when its context fills up. This OpenCode plugin lets the model decide.',
      'Before each request the plugin writes the conversation to a file. The model can shorten, delete or rewrite parts of it with its normal tools. The plugin checks the edited file, then sends it as the next input. The session that OpenCode stores never changes.',
    ],
    note: 'A port of pi-clm by Emanuel Casco, based on the paper Context Language Models (arXiv 2609.37725). Claude Code wrote the code and the docs, and I have not reviewed them by hand.',
  },
  {
    slug: 'skill-injector',
    line: 'Finds the right skill for each prompt by meaning, on your own CPU.',
    group: 'agents',
    stack: 'Rust',
    started: 'June 2026',
    repo: gh('skill-injector'),
    use: 'Use it when you have so many skills installed that your agent misses the one that fits.',
    body: [
      'Agents often do a job by hand when a skill for it is already installed, and the more skills you have, the easier it is to miss one.',
      'skill-injector is a Rust program called ski. It compares your prompt with every skill description, using a small embedding model and a reranker, and adds a skill to the prompt only when its score passes a fixed cutoff. If nothing fits, it adds nothing.',
      'It runs on the CPU with no API call. The README measures about 0.6 seconds per prompt. It works with Claude Code and OpenCode.',
    ],
  },
  {
    slug: 'personal-skills',
    line: '34 agent skills for reviews, experiments, releases and project setup.',
    group: 'agents',
    stack: 'Agent skills in Markdown, with Python and JavaScript checks',
    started: 'June 2026',
    repo: gh('personal-skills'),
    use: 'Pick the ones you need when an agent should follow the same steps every time.',
    body: [
      'A skill is a page of instructions that a coding agent loads when a task calls for it. These cover the whole job: audit a diff, plan an experiment, start a repo, find the cause of a failure.',
      'Each skill is a folder with one SKILL.md, in the open format that Claude Code, Codex, OpenCode and Cursor read. The repo is the package: npx skills add bcmyguest/personal-skills installs the ones you pick.',
    ],
  },
  {
    slug: 'ple-harness',
    line: 'My entry for an engineering competition for AI agents, Physical-Engineering’s Last Exam.',
    use: 'It runs an agent on long engineering tasks and checks the files before the agent may finish. The idea helps wherever an agent says it is done too early.',
    group: 'agents',
    stack: 'Python, TypeScript',
    started: 'December 2026',
    body: [
      'Agents that work for hours on one task can stop too early: they describe a plan, or leave a file unwritten, and call it done.',
      'This harness runs the Pi coding agent on the competition’s tasks. When the agent wants to stop, the harness checks that the requested files exist and open correctly, and sends the agent back if they do not.',
      'Long sessions are trimmed with my own smarter-compact. The entry began as the organisers’ sample.',
    ],
    note: 'Work in progress. No scores here.',
  },
  {
    slug: 'config',
    line: 'Sets up a new Linux machine with my editor, shell and tools.',
    group: 'setup',
    stack: 'Lua, Ansible, Neovim',
    started: 'November 2025',
    repo: gh('config'),
    use: 'Run one command on a fresh install and carry on working. I use it whenever a machine is new or has drifted.',
    body: [
      'A new machine starts without any of the tools you are used to. This repo turns the setup into a few playbooks that you can run again whenever something changes.',
      'nvim.yml installs Neovim, my plugins and the command-line tools around them on Debian, Ubuntu, Fedora or Arch. Other playbooks add Docker and coding tools, or a local AI stack. Each one can also run a single part.',
      'The Neovim setup loads most plugins only when they are needed. A lockfile pins their versions, and CI starts the editor on every change, so a broken setup fails there first.',
    ],
    note: 'It is my own setup. Read it for ideas before you run it.',
  },
  {
    slug: 'templates',
    line: 'Five starter repos with CI, commit hooks and dependency updates already set up.',
    group: 'setup',
    stack: 'GitHub Actions, pre-commit, Shell',
    started: 'November 2026',
    repo: 'https://github.com/bcmyguest?tab=repositories&q=template-',
    use: 'Use one when you start a Rust, Node or Python package, a skills pack or a docs site and want tests and checks from the first commit.',
    body: [
      'Every new project needs the same setup. These GitHub template repos do it once.',
      'You create a repo from one, run a script that renames everything, and push. Tests, commit checks and pinned dependency updates work from the first commit. Four of them also build releases from the commit history.',
      'This site started from template-docs-site.',
    ],
  },
  {
    slug: 'assisted-by',
    line: 'Blocks an agent’s commit until the message credits the AI.',
    group: 'setup',
    stack: 'Python',
    started: 'June 2026',
    repo: gh('assisted-by'),
    use: 'Use it when your commits should say which AI helped, in the format the Linux kernel asks for.',
    body: [
      'The Linux kernel has a rule for AI help: name the tool in an Assisted-by line, and leave Signed-off-by to people, because only a person can certify where code came from.',
      'assisted-by brings that rule to any repo. A skill teaches the agent the format. A Claude Code hook reads each git commit command, stops one with the wrong credit, and tells the agent how to fix it.',
    ],
    note: 'The hook works in Claude Code only. Other agents get the skill.',
  },
  {
    slug: 'hindsights-benchmark',
    line: 'Tests whether an agent’s memory can point to where a fact came from.',
    group: 'ideas',
    stack: 'Python, LangGraph, Hindsight, MLflow',
    started: 'October 2026',
    repo: gh('hindsights-benchmark'),
    site: { label: 'Published reports', url: 'https://bcmyguest.github.io/hindsights-benchmark/' },
    use: 'Memory alone opened the right source for 6 of 8 questions; adding a plain text search found all 8. Eight questions are too few to estimate accuracy.',
    body: [
      'If an agent remembers a number, can you check where it came from? This experiment keeps three separate memories and makes every figure quote its source passage.',
      'Hindsight alone opened the right source for 6 of 8 test questions. Adding a plain search over the source text found all 8.',
      'Eight questions are too few to estimate accuracy, and the published reports say so.',
    ],
    note: 'All people, policies and incidents in the repo’s own test data are made up.',
  },
  {
    slug: 'jev-debugger',
    line: 'Reads a whole codebase cheaply to decide where a security review should look first.',
    use: 'A small model scores every piece of code, and a large one reads only the top of the list. It is for repos too big to read in full, and it is still research.',
    group: 'ideas',
    stack: 'Python',
    started: 'September 2026',
    body: [
      'An agent that looks for security bugs picks which files to open, and it cannot find anything in the files it skips.',
      'jev-debugger splits a repo into small units and scores every one of them with a cheap classifier. A large language model then reads only the units that rank highest, and must cite the line behind each finding.',
      'This is defensive work, for checking code you are allowed to test.',
    ],
    note: 'Research in progress. The ranking has not yet passed its own test on code it had not seen, so there is no result to claim.',
  },
  {
    slug: 'disaster-harness',
    line: 'A small test bench for forecasting what a disaster response will need, such as staff.',
    use: 'It replays events in date order, so no forecast sees the future, and compares simple models. It runs on made-up data for now.',
    group: 'ideas',
    stack: 'Python, scikit-learn, Plotly',
    started: 'December 2026',
    body: [
      'A model that has seen how an event ended will look better than it is. This test bench makes that mistake hard to make.',
      'Events are replayed in date order. Each model forecasts first, and only then sees what happened. Two simple baselines run beside the models, and a report shows which ones do better than the baselines.',
      'The replay method comes from HAL-Predictor.',
    ],
    note: 'A toy so far: all data is synthetic, and the results say nothing about real disasters.',
  },
];

export const bySlug = (slug: string): Project => {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`no project "${slug}"`);
  return found;
};
