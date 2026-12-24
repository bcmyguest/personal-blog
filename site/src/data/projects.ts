export type Group = 'first' | 'agents' | 'setup' | 'rest' | 'open';

export interface Project {
  slug: string;
  /** The note under the name on the home page, also used in link previews. */
  note: string;
  group: Group;
  stack: string;
  started: string;
  /** Absent when the code is private. */
  repo?: string;
  site?: { label: string; url: string };
  body: string[];
}

const gh = (name: string) => `https://github.com/bcmyguest/${name}`;
const pages = (name: string) => ({ label: 'Docs', url: `https://bcmyguest.github.io/${name}/` });

export const GROUPS: { id: Group; title: string }[] = [
  { id: 'first', title: 'Start here' },
  { id: 'agents', title: 'For coding agents' },
  { id: 'setup', title: 'Machines and repos' },
  { id: 'rest', title: 'Everything else' },
  { id: 'open', title: 'Still testing' },
];

export const projects: Project[] = [
  {
    slug: 'temmo',
    note: 'Runs coding agents on your own machine and lets you steer them from your phone. If you use agents and like to leave your desk, this one is for you. The machine has to run Linux for now.',
    group: 'first',
    stack: 'TypeScript, JavaScript, React, Next.js, Postgres',
    started: 'November 2026',
    repo: gh('temmo'),
    site: pages('temmo'),
    body: [
      'Coding agents stop a lot, either to ask you something or to wait for approval. temmo runs them on your own machine (Claude Code, Codex, OpenCode and some others) and gives you an app on your phone, so you can answer, approve a command or merge the result from wherever you are.',
      'Agents can also work as a team, where one leads, one writes the code and one reviews it. Sessions you start from the phone run in a sandbox (NVIDIA OpenShell). Messages stay on your machine and your private network.',
      'The host has to run Linux for now. If you use one agent and sit there watching it anyway, you probably don’t need this.',
    ],
  },
  {
    slug: 'oncebitten',
    note: 'You correct an agent, and a later session does the same thing again. This turns the correction into a rule. It’s pre-alpha. It works, but expect things to change.',
    group: 'first',
    stack: 'Rust',
    started: 'November 2026',
    repo: gh('oncebitten'),
    site: { label: 'oncebitten.dev', url: 'https://oncebitten.dev/' },
    body: [
      'oncebitten keeps track of corrections, reverts and failing tests on your machine. If the same mistake shows up in two sessions, it suggests a rule. You can also just tell it the rule yourself.',
      'Once you approve it, the rule runs in the agent, when you push, and in CI. In the agent it can refuse a command before it runs, or report a bad edit right after it’s made, and if you try to push a bad edit it stops the push.',
      'It works with Claude Code, Codex, Copilot, Cursor, OpenCode and Pi.',
    ],
  },
  {
    slug: 'HAL-Predictor',
    note: 'Predicts the week’s NFL games, then learns from the results. I started it in 2017. It does a little better than a plain Elo rating, but don’t expect it to beat the betting line (sorry).',
    group: 'first',
    stack: 'Python, Streamlit, Docker',
    started: 'September 2017',
    body: [
      'HAL rates each team’s attack and defence, predicts the next games, and adjusts the ratings once the scores are in.',
      'It’s easy to look smart about games that have already been played. To avoid that, I test it by replaying past seasons in order, and every game is predicted before its result is used.',
      'From 2018 to 2024 the basic HAL model picked about 63.8% of winners. A plain Elo rating picked about 63.1%, so the gap is pretty small. That’s a test of one simple model, so please don’t use it to try to beat the betting line.',
      'There’s a private site that shows each game’s win chance and projected score next to the betting line, and an email with the weekend’s picks goes out on Sunday morning.',
    ],
  },
  {
    slug: 'wteam',
    note: 'Pairs of agents work through your tickets: one builds, the other reviews. It costs a lot more than one session on its own, so save it for when the review matters.',
    group: 'agents',
    stack: 'Rust',
    started: 'October 2026',
    repo: gh('wteam'),
    site: pages('wteam'),
    body: [
      'You write the tickets, and wteam gives each one to a worker and then sends the result to a separate reviewer. If the review fails, the ticket goes back to the worker with the findings, otherwise it becomes a commit.',
      'Several pairs can run at once, and the messages between them are plain files you can read afterwards.',
      'It isn’t cheap. In a benchmark of 34 small exercises, four Haiku workers with Sonnet reviewers passed 28 for $12.23. One Sonnet session on its own passed 27 for $0.79. If the work is small, just use the one session.',
    ],
  },
  {
    slug: 'huddle',
    note: 'If you run two agents in the same repo, this tells each of them what the other one is about to change.',
    group: 'agents',
    stack: 'Shell, TypeScript',
    started: 'June 2026',
    repo: gh('huddle'),
    body: [
      'Say one agent is on the frontend and another is on the backend. Neither knows the other is changing the API between them.',
      'huddle keeps a shared board for the repo, in plain files. When an agent gets a plan approved, or edits something shared like an API schema or a migration, it goes on the board. The other agents see it with their next prompt, so they don’t have to remember to check.',
      'It works with Claude Code and OpenCode, and between the two. There’s no server to run.',
    ],
  },
  {
    slug: 'openmem',
    note: 'Memory that your coding agents share, so a new session can look up what you decided in the last one.',
    group: 'agents',
    stack: 'JavaScript, Python, Docker',
    started: 'October 2026',
    repo: gh('openmem'),
    site: pages('openmem'),
    body: [
      'A new session knows nothing about the last one. openmem puts what’s in your repos, notes and old chats into one memory that Claude Code, Codex, Cursor and OpenCode can all search and add to.',
      'The memory itself is Hindsight by default, and you can swap it for mem0 or Cognee. Your data doesn’t move when you switch, though. You have to export it and import it again.',
      'There’s a setup wizard that installs all of it.',
    ],
  },
  {
    slug: 'smarter-compact',
    note: 'For long sessions. It moves the old messages into a local store that the agent can search, instead of squashing them into a summary.',
    group: 'agents',
    stack: 'JavaScript, Python, SQLite',
    started: 'November 2026',
    repo: gh('smarter-compact'),
    site: pages('smarter-compact'),
    body: [
      'Every request in a long session sends the whole conversation again. The usual fix is to summarize it, and that loses details.',
      'This one saves every message in a local SQLite file. When the prompt gets to your limit, the oldest messages come out and a pointer goes in their place. If the agent needs a detail back, it searches for it. The cut stays in the same spot between requests, so the prompt cache still works.',
      'It works with Claude Code, Codex, OpenCode and Pi.',
    ],
  },
  {
    slug: 'baton',
    note: 'Two small skills, handoff and pickup, for when a debugging session has to stop before the bug is fixed.',
    group: 'agents',
    stack: 'Agent skills in Markdown',
    started: 'June 2026',
    repo: gh('baton'),
    body: [
      'The next session usually starts from zero and tries the same dead ends again. handoff writes down what’s confirmed, what’s been ruled out and what to do next. pickup reads that, tells you what it thinks the goal is, and waits for you to confirm before it carries on.',
      'Both are plain Markdown files that Claude Code, Codex and OpenCode can read.',
    ],
  },
  {
    slug: 'personal-skills',
    note: 'The skills I give my agents. There are more than 30, so take the ones you want and ignore the rest.',
    group: 'agents',
    stack: 'Markdown, with some Python and JavaScript checks',
    started: 'June 2026',
    repo: gh('personal-skills'),
    body: [
      'A skill is a page of instructions that an agent loads when it needs it. Mine cover things like checking a diff, planning an experiment, starting a repo and finding out why something broke.',
      'They work in Claude Code, Codex, OpenCode and Cursor. To pick the ones you want, run npx skills add bcmyguest/personal-skills.',
    ],
  },
  {
    slug: 'skill-injector',
    note: 'Finds the skill that fits your prompt. It helps if you have too many of them (see above), but if you only have a few you can skip this one.',
    group: 'agents',
    stack: 'Rust',
    started: 'June 2026',
    repo: gh('skill-injector'),
    body: [
      'Agents often do a job by hand when there’s already a skill for it, and the more skills you have, the easier it is to miss one.',
      'This compares your prompt with every skill description and adds a skill only if the match is good enough, so sometimes it won’t add anything.',
      'It runs on your own CPU with no API call, but it does take about 0.6 seconds per prompt. It works with Claude Code and OpenCode.',
    ],
  },
  {
    slug: 'powerline-claude',
    note: 'A status line for Claude Code with the model, tokens, cost and time in it.',
    group: 'agents',
    stack: 'Rust',
    started: 'July 2026',
    repo: gh('powerline-claude'),
    body: [
      'You choose what goes in the bar, the order and the theme, or you can write your own theme in YAML. If your terminal is narrow, it shortens the path and drops whatever doesn’t fit.',
      'It’s one Rust binary, for Linux and macOS. It was inspired by starship-claude and powerline-go.',
    ],
  },
  {
    slug: 'opencode-clm',
    note: 'An OpenCode plugin that lets the model edit its own context. Claude Code wrote it and I haven’t reviewed the code by hand, so be warned.',
    group: 'agents',
    stack: 'TypeScript',
    started: 'October 2026',
    repo: gh('opencode-clm'),
    body: [
      'When the context fills up, most tools pick what to drop, but this one leaves that up to the model. Before each request the conversation is written to a file, and the model can shorten, delete or rewrite parts of it. The session that OpenCode stores doesn’t change.',
      'The idea isn’t mine. It’s a port of pi-clm by Emanuel Casco, which is based on the paper Context Language Models (arXiv 2609.37725).',
      'Claude Code wrote the code and the docs, and I haven’t reviewed them by hand.',
    ],
  },
  {
    slug: 'config',
    note: 'My Linux setup: Neovim, the shell and the tools around them. It’s built for me, so I’d read it for ideas before running it.',
    group: 'setup',
    stack: 'Lua, Ansible, Neovim',
    started: 'November 2025',
    repo: gh('config'),
    body: [
      'It’s a few Ansible playbooks. The main one installs Neovim, my plugins and the command line tools around them on Debian, Ubuntu, Fedora or Arch. The others add Docker and coding tools, or what you need to run AI models locally. You can run them again when something changes.',
      'The plugin versions are pinned, and CI starts the editor on every change to check that it still opens.',
      'If you do run it, I’d try it on a machine you don’t care about first.',
    ],
  },
  {
    slug: 'templates',
    note: 'Starter repos with the CI and commit hooks already done. This site came from one of them.',
    group: 'setup',
    stack: 'GitHub Actions, pre-commit, Shell',
    started: 'November 2026',
    repo: 'https://github.com/bcmyguest?tab=repositories&q=template-',
    body: [
      'There are five of them, for Rust, Node, Python, agent skills and docs sites. You make a repo from one, run a script that renames everything, and push. Tests, commit checks and dependency updates work from the first commit, and four of the five can also build releases.',
      'This site started from the docs one.',
    ],
  },
  {
    slug: 'assisted-by',
    note: 'Stops an agent’s commit until the message says which AI helped, in the format the Linux kernel uses.',
    group: 'setup',
    stack: 'Python',
    started: 'June 2026',
    repo: gh('assisted-by'),
    body: [
      'The Linux kernel has a rule for this. You name the tool in an Assisted-by line, and only a person can add Signed-off-by, because only a person can vouch for where the code came from.',
      'This brings the same rule to your own repos. A skill teaches the agent the format, and a hook stops the commit if it gets it wrong and tells it how to fix it. The hook only works in Claude Code. Other agents just get the skill.',
    ],
  },
  {
    slug: 'local-bnb',
    note: 'A one-page site for a rental. It puts the Airbnb bookings and the private ones on the same calendar.',
    group: 'rest',
    stack: 'TypeScript, React, MUI, OpenLayers',
    started: 'March 2026',
    repo: gh('local-bnb'),
    body: [
      'If you rent out a place on Airbnb and also take bookings yourself, visitors need to see both. This reads two calendar files, one from Airbnb and one you keep, and shows them as one calendar. There’s also a photo gallery and a map.',
      'It’s a static site, so there’s no server and no database. The calendar files in the repo are sample data.',
    ],
  },
  {
    slug: 'switchplinth',
    note: 'Reads the decisions in your design docs and shows what would change if you had picked the other option. It’s a work in progress.',
    group: 'rest',
    stack: 'Python, TypeScript, Qdrant, SQLite',
    started: 'October 2026',
    repo: gh('switchplinth'),
    site: pages('switchplinth'),
    body: [
      'Design docs will usually tell you why a system uses Kafka, but not often what would be different without it.',
      'This reads the decision records and design notes in your repo and builds a map of the parts and the decisions behind them, with a link back to the passage each one came from. Pick a different option and you can see what changes. Your docs aren’t touched.',
      'It’s a work in progress. The demo uses a mock extractor that was tuned for it, and I’ve only tested the version with a local model on small samples.',
    ],
  },
  {
    slug: 'openlayers-poc',
    note: 'A map of emission sites and the areas that were observed. It’s a proof of concept, vibe coded, and all the data is made up.',
    group: 'rest',
    stack: 'TypeScript, React, OpenLayers, Redux',
    started: 'August 2025',
    repo: gh('openlayers-poc'),
    body: [
      'You can turn three layers on and off: the areas that were observed, the sites and the emissions. Sites that are close together become one marker until you zoom in, and you can click a marker for the details.',
      'A script makes the data. There’s a small sample to start with, or a full set of 500,000 observations and 50,000 sites.',
    ],
  },
  {
    slug: 'hindsights-benchmark',
    note: 'Can an agent’s memory tell you where a fact came from? Mostly, but I only tried eight questions, so don’t read too much into it.',
    group: 'open',
    stack: 'Python, LangGraph, Hindsight, MLflow',
    started: 'October 2026',
    repo: gh('hindsights-benchmark'),
    site: { label: 'Reports', url: 'https://bcmyguest.github.io/hindsights-benchmark/' },
    body: [
      'If an agent remembers a number, can you check where it came from? In this one there are three separate memories, and the agent has to quote the source passage for every figure.',
      'With Hindsight on its own, it opened the right source for 6 of 8 questions. With a plain search over the source text added, it found all 8.',
      'Eight questions is too few to say how accurate it really is, and the reports say so too. The repo’s own test data is made up.',
    ],
  },
  {
    slug: 'jev-debugger',
    note: 'Scores a whole codebase cheaply to work out where to look first for security bugs. I have no result to show for it yet.',
    group: 'open',
    stack: 'Python',
    started: 'September 2026',
    body: [
      'An agent looking for security bugs can’t find anything in the files it doesn’t open. So this splits a repo into small pieces and scores all of them with a cheap model. A large model then reads only the ones at the top, and has to point to the line behind anything it finds.',
      'It’s for checking code you’re allowed to test.',
      'This is still research. The ranking hasn’t passed its own test on code it hadn’t seen before, so I can’t tell you that it works.',
    ],
  },
  {
    slug: 'ple-harness',
    note: 'My entry for Physical-Engineering’s Last Exam, an engineering competition for AI agents. It checks that the files exist before the agent gets to say it’s done.',
    group: 'open',
    stack: 'Python, TypeScript',
    started: 'December 2026',
    body: [
      'Agents that work on something for hours can stop too early. They describe a plan, or leave a file out, and call it done.',
      'This runs the Pi coding agent on the competition’s tasks. When the agent wants to stop, it checks that the files it was asked for exist and open properly, and sends the agent back if they don’t. It uses smarter-compact (also mine) for the long sessions.',
      'It started from the organisers’ sample and it’s still a work in progress, and I haven’t put any scores here.',
    ],
  },
  {
    slug: 'disaster-harness',
    note: 'A way to test forecasts of what a disaster response will need, such as staff. All the data is made up for now.',
    group: 'open',
    stack: 'Python, scikit-learn, Plotly',
    started: 'December 2026',
    body: [
      'It works a lot like HAL-Predictor. Events are replayed in date order, and each model has to make its forecast before it sees what happened. Two simple baselines run next to the models, and a report shows which models do better.',
      'It’s a toy so far. The data is synthetic, so the results say nothing about real disasters.',
    ],
  },
];

export const bySlug = (slug: string): Project => {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`no project "${slug}"`);
  return found;
};
