export type Group = 'first' | 'agents' | 'setup' | 'rest' | 'open';

export interface Link {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  /** The note under the name on the home page, also used in link previews. */
  note: string;
  group: Group;
  stack: string;
  started: string;
  /** Absent when the code is private. */
  repo?: string;
  links?: Link[];
  /** The repos behind an entry that stands for several. */
  parts?: Link[];
  body: string[];
}

const gh = (name: string) => `https://github.com/bcmyguest/${name}`;
const docs = (name: string) => ({ label: 'Docs', url: `https://bcmyguest.github.io/${name}/` });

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
    note: 'Runs coding agents on your own machine and lets you keep an eye on them (or boss them around) from your phone. Linux only for now.',
    group: 'first',
    stack: 'TypeScript, JavaScript, React, Next.js, Postgres',
    started: 'November 2026',
    repo: gh('temmo'),
    links: [docs('temmo')],
    body: [
      'Coding agents stop a lot, either to ask you something or to wait for you to approve a command, and that usually means going back to your desk. temmo runs them on your own machine and gives you an app on your phone, so you can answer, approve or merge the result from wherever you are.',
      'It works with Claude Code, Codex, OpenCode and some others. You can also have a few agents work as a team, where one leads, one writes the code and one reviews it.',
      'Your messages stay on your machine and your private network, and if you add NVIDIA OpenShell, the sessions you start from the phone run in a sandbox. The machine it runs on has to be Linux for now.',
    ],
  },
  {
    slug: 'oncebitten',
    note: 'For when you’ve corrected an agent and it does the same thing again next session. It turns the correction into a rule that gets enforced. It’s still early, so expect some rough edges.',
    group: 'first',
    stack: 'Rust',
    started: 'November 2026',
    repo: gh('oncebitten'),
    links: [{ label: 'oncebitten.dev', url: 'https://oncebitten.dev/' }],
    body: [
      'oncebitten keeps track of the corrections you make, the commits you revert and the tests that fail, all on your own machine. When the same mistake shows up in two sessions it suggests a rule for it, or you can skip the wait and write the rule yourself.',
      'Once you approve a rule, it runs in the agent, when you push, and in CI. That means it can refuse a bad command before it runs, point out a bad edit right after it’s made, and stop the push if the edit is still there.',
      'It works with Claude Code, Codex, Copilot, Cursor, OpenCode and Pi. It’s still early, so expect some rough edges.',
    ],
  },
  {
    slug: 'HAL-Predictor',
    note: 'Predicts NFL games every week and learns from the results as they come in. I started it in 2017, and the best model so far has picked about 67% of winners using the betting spread.',
    group: 'first',
    stack: 'Python, Streamlit, Docker',
    started: 'September 2017',
    body: [
      'HAL rates every team’s attack and defence, uses those ratings to predict the next week’s games, and then adjusts them once the scores are in.',
      'It’s easy to look smart about games that have already been played, so I test it by replaying past seasons in order, and it has to predict each game before it’s allowed to see the score.',
      'The original HAL picked 63.8% of winners from 2018 to 2024. There have been several hundred newer models since then. The best one that uses the betting spread picked 66.9% over 2,198 games (2018 to 2025), and the best one that never looks at a betting line picked 64.6% over 2,992 games (2013 to 2023). The seasons are different, so you can’t compare the three directly, and when you keep the best of that many tries some of it is luck, so expect a bit less from them on a new season.',
      'There’s a private site that shows each game’s win chance and projected score next to the betting line, and an email with the weekend’s picks goes out on Sunday morning.',
    ],
  },
  {
    slug: 'wteam',
    note: 'Agents work through your tickets in pairs, where one writes the code and the other reviews it. It costs a lot more than a single session, so I’d save it for when the review really matters.',
    group: 'agents',
    stack: 'Rust',
    started: 'October 2026',
    repo: gh('wteam'),
    links: [docs('wteam')],
    body: [
      'You write the tickets, and wteam gives each one to a worker and then sends the result to a separate reviewer. If the review passes, it becomes a commit. If it doesn’t, the ticket goes back to the worker along with what the reviewer found.',
      'Several pairs can run at the same time, and the messages between them are plain files, so you can go back and read how they got there.',
      'It isn’t cheap though. I ran each setup once on 34 small exercises with hidden tests, and four Haiku workers with Sonnet reviewers passed 28 of them for $12.23, while one Sonnet session on its own passed 27 for $0.79. For small jobs like those you’re better off with the one session.',
    ],
  },
  {
    slug: 'openmem',
    note: 'There are a lot of memory systems for agents and they all work a little differently. This lets you use Hindsight, mem0 or Cognee with Claude Code, Codex, Cursor or OpenCode.',
    group: 'agents',
    stack: 'JavaScript, Python, Docker',
    started: 'October 2026',
    repo: gh('openmem'),
    links: [docs('openmem')],
    body: [
      'A new session doesn’t know anything about the last one, so you end up explaining the same decisions again. openmem puts what’s in your repos, notes and old chats into one memory that Claude Code, Codex, Cursor and OpenCode can all search and add to.',
      'You pick what sits underneath. It’s Hindsight by default, and you can switch to mem0 or Cognee without setting up your agents again. The one catch is that your memories don’t move over by themselves, so you’ll need to export them and import them again.',
      'There’s a setup wizard that installs all of it for you.',
    ],
  },
  {
    slug: 'smarter-compact',
    note: 'Uses ideas from recent research to help agents work smarter with less context. Older messages move out of the way, and the agent can search for them if it needs them again.',
    group: 'agents',
    stack: 'JavaScript, Python, SQLite',
    started: 'November 2026',
    repo: gh('smarter-compact'),
    links: [docs('smarter-compact'), { label: 'The research behind it', url: 'https://bcmyguest.github.io/smarter-compact/context-research/' }],
    body: [
      'Every request in a long session sends the whole conversation again, which gets slow and expensive. The usual fix is to squash it all into a summary, but then the details are gone.',
      'This saves every message in a local SQLite file instead. When the prompt reaches your limit, the oldest messages come out and a short pointer goes in their place, and if the agent needs one of them back it can search for it. The cut stays in the same spot from one request to the next, so the prompt cache still works.',
      'It works with Claude Code, Codex, OpenCode and Pi.',
    ],
  },
  {
    slug: 'huddle',
    note: 'Lets agents working in the same repo see what the others are planning, so they don’t step on each other’s toes.',
    group: 'agents',
    stack: 'Shell, TypeScript',
    started: 'June 2026',
    repo: gh('huddle'),
    body: [
      'Say you have one agent on the frontend and another on the backend. If one of them changes the API between the two, the other has no idea until something breaks.',
      'huddle keeps a shared board for the repo in plain files. When an agent gets a plan approved, or edits something the others rely on (like an API schema or a migration), it goes on the board, and the other agents see it with their next prompt. They don’t have to remember to check.',
      'It works with Claude Code and OpenCode, including one of each in the same repo, and there’s no server to run.',
    ],
  },
  {
    slug: 'skill-injector',
    note: 'Agents often skip a skill even when they have the right one. This finds the one that fits your prompt and points them to it.',
    group: 'agents',
    stack: 'Rust',
    started: 'June 2026',
    repo: gh('skill-injector'),
    body: [
      'Agents will often do a job by hand when there’s already a skill for it, and the more skills you have installed, the easier it is for them to miss the right one.',
      'This compares your prompt with the description of every skill you have and adds the best match. If nothing fits well enough it stays out of the way, so you won’t see it on every prompt.',
      'It runs on your own CPU without calling an API, and it adds about 0.6 seconds to each prompt. It works with Claude Code and OpenCode.',
    ],
  },
  {
    slug: 'personal-skills',
    note: 'The skills I use with my agents, for things like debugging, checking an agent’s changes and getting a PR merged.',
    group: 'agents',
    stack: 'Markdown, with some Python and JavaScript checks',
    started: 'June 2026',
    repo: gh('personal-skills'),
    body: [
      'A skill is a page of instructions that an agent only loads when it needs it. I have more than 30 of them, and they cover things like checking a diff, planning an experiment, starting a new repo and finding out why something broke.',
      'They work in Claude Code, Codex, OpenCode and Cursor. If you’d like to try some, npx skills add bcmyguest/personal-skills lets you pick the ones you want.',
    ],
  },
  {
    slug: 'baton',
    note: 'Two skills for picking up where you left off. One writes down what you’ve tried so far, and the other reads it back in the next session.',
    group: 'agents',
    stack: 'Agent skills in Markdown',
    started: 'June 2026',
    repo: gh('baton'),
    body: [
      'When you have to stop in the middle of a debugging session, the next one usually starts from zero and tries the same dead ends all over again.',
      'The first skill, handoff, writes down what you’ve confirmed, what you’ve ruled out and what to do next. The second one, pickup, reads that back in the new session and tells you what it thinks the goal is, then waits for you to confirm before it carries on.',
      'They’re both plain Markdown files, and they work with Claude Code, Codex and OpenCode.',
    ],
  },
  {
    slug: 'powerline-claude',
    note: 'A status line for Claude Code that shows the model, tokens, cost and time. It comes with a few themes, or you can make your own.',
    group: 'agents',
    stack: 'Rust',
    started: 'July 2026',
    repo: gh('powerline-claude'),
    body: [
      'It’s a status line for Claude Code that shows things like the model, tokens, cost and time. You choose what goes in the bar and in what order, then pick one of the themes or write your own in YAML. If your terminal is narrow, it shortens the path and drops the parts that don’t fit.',
      'It’s a single Rust binary for Linux and macOS, inspired by starship-claude and powerline-go.',
    ],
  },
  {
    slug: 'opencode-clm',
    note: 'Lets an agent edit its own context in OpenCode. It’s a port of a Pi extension, and I mostly did it to test out using Claude Code to migrate between languages and frameworks.',
    group: 'agents',
    stack: 'TypeScript',
    started: 'October 2026',
    repo: gh('opencode-clm'),
    links: [{ label: 'The original, pi-clm', url: 'https://github.com/lolipopshock/pi-clm' }],
    body: [
      'When the context fills up, most tools decide for the model what gets dropped. This one leaves it up to the model. Before each request the conversation is written to a file, and the model can shorten, delete or rewrite parts of it, while the session that OpenCode stores stays the same.',
      'It’s a port of pi-clm by Emanuel Casco, which is based on the paper Context Language Models (arXiv 2609.37725).',
      'Claude Code wrote the code and the docs, and I haven’t reviewed them by hand, so keep that in mind if you try it.',
    ],
  },
  {
    slug: 'config',
    note: 'My Linux setup: Neovim, the shell and the tools around them, and the Ansible to install it all.',
    group: 'setup',
    stack: 'Lua, Ansible, Neovim',
    started: 'November 2025',
    repo: gh('config'),
    body: [
      'It’s a few Ansible playbooks, so I don’t have to set up a new machine by hand. The main one installs Neovim, my plugins and the command line tools around them on Debian, Ubuntu, Fedora or Arch. There are others for Docker and coding tools, and for running AI models locally.',
      'You can run them again whenever something changes. The plugin versions are pinned, and CI opens the editor on every change to make sure I haven’t broken it.',
    ],
  },
  {
    slug: 'templates',
    note: 'Starter repos with the CI and commit hooks already set up. All of them except the docs site come with a release workflow too.',
    group: 'setup',
    stack: 'GitHub Actions, pre-commit, Shell',
    started: 'November 2026',
    parts: [
      { label: 'Rust CLI', url: gh('template-rust-cli') },
      { label: 'npm package', url: gh('template-node-package') },
      { label: 'Python package', url: gh('template-python-package') },
      { label: 'docs site', url: gh('template-docs-site') },
      { label: 'skills pack', url: gh('template-skills-pack') },
    ],
    body: [
      'Setting up a new repo is mostly the same work every time, so I put it in templates. You make a repo from one, run a script that renames everything, and push. The tests, commit checks and dependency updates all work from the first commit.',
      'The docs site publishes itself to GitHub Pages (this site started from that one), and the other four can build and publish releases.',
    ],
  },
  {
    slug: 'claude-memory',
    note: 'The instructions I give all of my agents, with a script that installs them for Claude Code, Codex and Cursor.',
    group: 'setup',
    stack: 'Markdown, Shell, Python',
    started: 'July 2026',
    repo: gh('claude-memory'),
    body: [
      'Claude Code, Codex and Cursor each read their instructions from a different file. I keep mine in one place, and the script puts them where each agent looks for them without touching anything else you’ve written there.',
      'They cover things like how to write, when to run the tests and when to stop and ask me first. The script can also install my other agent tools, and you can run it again whenever the instructions change.',
    ],
  },
  {
    slug: 'assisted-by',
    note: 'Makes sure an agent’s commits say which AI helped, in the same format the Linux kernel uses.',
    group: 'setup',
    stack: 'Python',
    started: 'June 2026',
    repo: gh('assisted-by'),
    body: [
      'The Linux kernel has a rule for commits that an AI helped with. You name the tool in an Assisted-by line, and only a person can add Signed-off-by, because only a person can vouch for where the code came from.',
      'This brings the same rule to your own repos. A skill teaches the agent the format, and if it still gets it wrong, a hook stops the commit and tells it how to fix the message. The hook only works in Claude Code, so other agents just get the skill.',
    ],
  },
  {
    slug: 'local-bnb',
    note: 'A one-page site for a rental that puts the Airbnb and private bookings on the same calendar.',
    group: 'rest',
    stack: 'TypeScript, React, MUI, OpenLayers',
    started: 'March 2026',
    repo: gh('local-bnb'),
    body: [
      'If you rent out a place on Airbnb and also take bookings yourself, your guests need to see both before they ask about a date. This reads two calendar files, one from Airbnb and one you keep, and shows them as a single calendar next to a photo gallery and a map.',
      'It’s a static site, so you can host it pretty much anywhere without a server or a database. The calendar files in the repo are sample data, so you’d swap in your own.',
    ],
  },
  {
    slug: 'switchplinth',
    note: 'Reads the decisions in your design docs and shows you what would change if you had gone the other way.',
    group: 'rest',
    stack: 'Python, TypeScript, Qdrant, SQLite',
    started: 'October 2026',
    repo: gh('switchplinth'),
    links: [docs('switchplinth')],
    body: [
      'Design docs will usually tell you why a system uses Kafka, but they rarely tell you what would be different if it didn’t.',
      'This reads the decision records and design notes in your repo and builds a map of the parts and the decisions behind them, with a link back to the passage each one came from. You can pick a different option and see what changes on the map, and it won’t touch your docs.',
      'It’s still a work in progress. The demo uses a mock extractor that was tuned for it, and the version that uses a local model has only been tested on small samples.',
    ],
  },
  {
    slug: 'jev-debugger',
    note: 'Scores a whole codebase cheaply to figure out where to look first for security bugs.',
    group: 'open',
    stack: 'Python',
    started: 'September 2026',
    body: [
      'An agent looking for security bugs can’t find anything in the files it never opens, and having a large model read every file gets expensive. So this splits a repo into small pieces, scores all of them with a cheap model, and only gives the highest scoring ones to a large model. For anything it finds, the large model has to point to the exact line.',
      'It’s meant for code you’re allowed to test. It’s also still research, and the ranking hasn’t passed its own test yet on code it hadn’t seen before.',
    ],
  },
  {
    slug: 'ple-harness',
    note: 'My entry for Physical-Engineering’s Last Exam, an engineering competition for AI agents.',
    group: 'open',
    stack: 'Python, TypeScript',
    started: 'December 2026',
    body: ['This is my entry for Physical-Engineering’s Last Exam, an engineering competition for AI agents. It’s still a work in progress, so there isn’t much to show yet.'],
  },
  {
    slug: 'disaster-harness',
    note: 'Tests forecasts of what a disaster response will need, like staff and funding. It runs on made-up data for now.',
    group: 'open',
    stack: 'Python, scikit-learn, Plotly',
    started: 'December 2026',
    body: [
      'This tests forecasts of what a disaster response will need, like staff and funding. It works a lot like HAL-Predictor. Events are replayed in date order, and each model has to make its forecast before it gets to see what happened. Two simple baselines run next to the models, so the report shows whether a model is actually better than a basic guess.',
      'All of the data is made up for now, so the results don’t tell you anything about real disasters yet.',
    ],
  },
];
