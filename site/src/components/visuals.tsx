import type { ReactNode } from 'react';
import type { ImageMetadata } from 'astro';
import bnbCalendar from '../assets/bnb-calendar.webp';
import bnbPhoto from '../assets/bnb-photo.webp';
import bnbWide from '../assets/bnb-wide.webp';
import halGame from '../assets/hal-game.webp';
import halGames from '../assets/hal-games.webp';
import map from '../assets/map.webp';
import mapDetail from '../assets/map-detail.webp';
import onceDark from '../assets/oncebitten-dark.svg';
import onceLight from '../assets/oncebitten.svg';
import spDecision from '../assets/switchplinth-decision.webp';
import onceFlowDark from '../assets/oncebitten-flow-dark.svg';
import onceFlow from '../assets/oncebitten-flow.svg';
import memory from '../assets/openmem-memory.webp';
import memoryDark from '../assets/openmem-memory-dark.webp';
import memoryWide from '../assets/openmem-memory-wide.webp';
import memoryWideDark from '../assets/openmem-memory-wide-dark.webp';
import widths from '../assets/powerline-widths.webp';
import widthsNarrow from '../assets/powerline-widths-narrow.webp';
import compactVideoDark from '../assets/smarter-compact-dark.mp4?url';
import compactPhone from '../assets/smarter-compact-phone.webp';
import compactPhoneDark from '../assets/smarter-compact-phone-dark.webp';
import compactPoster from '../assets/smarter-compact-poster.webp';
import compactPosterDark from '../assets/smarter-compact-poster-dark.webp';
import compactVideo from '../assets/smarter-compact.mp4?url';
import scratchVideoDark from '../assets/scratchpad-dark.mp4?url';
import scratchPoster from '../assets/scratchpad-poster.webp';
import scratchPosterDark from '../assets/scratchpad-poster-dark.webp';
import scratchVideo from '../assets/scratchpad.mp4?url';
import spChanges from '../assets/switchplinth-changes.webp';
import spPipeline from '../assets/switchplinth-pipeline.webp';
import spMap from '../assets/switchplinth-map.webp';
import temmoAllowed from '../assets/temmo-allowed.webp';
import temmoAsk from '../assets/temmo-ask.webp';
import temmoCard from '../assets/temmo-card.webp';
import temmoVideo from '../assets/temmo-demo.mp4?url';
import temmoPoster from '../assets/temmo-poster.webp';
import wteamVideo from '../assets/wteam-demo.mp4?url';
import wteamPoster from '../assets/wteam-poster.webp';
import wteamTickets from '../assets/wteam-tickets.webp';
import wteamTicketsPhone from '../assets/wteam-tickets-phone.webp';
import statusline from '../data/statusline.json';

export interface Visual {
  figure: ReactNode;
  caption?: ReactNode;
  /** Uses the margin column too, for pictures with small text. */
  wide?: boolean;
}

interface Picture {
  src: ImageMetadata;
  /** Replaces the picture on phones, where the whole one is too small to read. */
  phone?: ImageMetadata;
  alt: string;
}

const Img = ({ src, phone, alt }: Picture) => (
  <picture>
    {phone && <source media="(max-width: 760px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
    <img src={src.src} width={src.width} height={src.height} alt={alt} loading="lazy" decoding="async" />
  </picture>
);

const FullSize = (props: Picture) => (
  <a href={props.src.src}>
    <Img {...props} />
    <span className="sr">Open at full size</span>
  </a>
);

/** Starts only when the reader presses play, so nothing moves on its own. */
const Video = ({ src, poster, label }: { src: string; poster: ImageMetadata; label: string }) => (
  <video src={src} poster={poster.src} width={poster.width} height={poster.height} aria-label={label} controls muted playsInline preload="metadata" />
);

const Themed = ({ light, dark }: { light: ReactNode; dark: ReactNode }) => (
  <>
    <div className="on-light">{light}</div>
    <div className="on-dark">{dark}</div>
  </>
);

export const Cookie = ({ size, alt }: { size: number; alt: string }) => (
  <span className="cookie">
    <img className="on-light" src={onceLight.src} width={size} height={size} alt={alt} />
    <img className="on-dark" src={onceDark.src} width={size} height={size} alt={alt} />
  </span>
);

export function StatusLines({ width, rows }: { width: 'wide' | 'narrow'; rows?: number }) {
  return (
    <div className={`sl sl-${width}`}>
      {statusline[width].slice(0, rows).map((r) => (
        <div key={r.theme}>
          {rows !== 1 && <div className="sl-name">{r.theme}</div>}
          <div
            className="sl-bar"
            role="img"
            aria-label={`Status line in ${r.theme}: folder, model, tokens${width === 'wide' ? ', cost, time and effort' : ''}`}
          >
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

const MAP_ALT = 'Map of the Texas coast around Houston. Blue squares are observed areas and coloured dots are sites, such as wells and pipeline junctions.';
const MEMORY_ALT =
  'Diagram. Repos, notes, papers and feeds go through the openmem indexer into one memory provider (Hindsight, mem0 or Cognee). Claude Code, Codex, Cursor and OpenCode reach it through openmem’s MCP tools.';
const FLOW_ALT =
  'Flowchart. A repeated mistake is triaged. If it can be a rule, a draft is written as proposed and replayed, and ends up proven or unproven. If not, it is queued as a finding.';
const COMPACT_LABEL =
  'Animated diagram, 14 seconds, no sound. The context fills up, the oldest messages move to a saved transcript, and a short pointer stays in their place.';

const SCRATCH_LABEL =
  'Animated diagram, no sound. The agent writes its goal, status and decisions to a scratchpad, and the scratchpad goes back into the prompt after a trim.';
const SP_MAP_ALT = 'Map of a food delivery system with a side panel. In the panel, event delivery has been switched from Apache Kafka to Amazon SQS.';
const HAL_ALT =
  'Two forecast cards. Green Bay has a 64% chance against Chicago, and Kansas City 71% against Denver. Each card has a projected score and the betting line.';
const BNB_ALT = 'Rental site for Heron Point Cottage, with drawings of a cottage by a lake.';

const flow = <Themed light={<Img src={onceFlow} alt={FLOW_ALT} />} dark={<Img src={onceFlowDark} alt={FLOW_ALT} />} />;
const memoryDiagram = (
  <Themed light={<Img src={memoryWide} phone={memory} alt={MEMORY_ALT} />} dark={<Img src={memoryWideDark} phone={memoryDark} alt={MEMORY_ALT} />} />
);
const halCards = <Img src={halGames} phone={halGame} alt={HAL_ALT} />;
const OSM = (
  <>
    Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors.
  </>
);

/** Pictures on the home page, sized to be read there. */
export const previews: Partial<Record<string, Visual>> = {
  temmo: { figure: <Img src={temmoCard} alt="A chat in temmo. The agent has written an export and asks to run npm test, with Allow and Deny buttons." /> },
  oncebitten: { figure: flow },
  'HAL-Predictor': { figure: halCards, caption: 'Made-up numbers.', wide: true },
  wteam: {
    figure: <Img src={wteamTickets} phone={wteamTicketsPhone} alt="Terminal with wteam at the end of a run: four tickets, all marked done." />,
    caption: 'A scripted demo, so the token counts mean nothing.',
    wide: true,
  },
  openmem: { figure: memoryDiagram, wide: true },
  'smarter-compact': {
    figure: (
      <Themed
        light={<Img src={compactPoster} phone={compactPhone} alt="Diagram: old messages move from the model’s context to a saved transcript." />}
        dark={<Img src={compactPosterDark} phone={compactPhoneDark} alt="Diagram: old messages move from the model’s context to a saved transcript." />}
      />
    ),
    wide: true,
  },
  'powerline-claude': {
    figure: (
      <>
        <StatusLines width="wide" />
        <StatusLines width="narrow" />
      </>
    ),
  },
  'local-bnb': { figure: <Img src={bnbWide} phone={bnbPhoto} alt={BNB_ALT} />, caption: 'A made-up cottage.' },
  switchplinth: { figure: <Img src={spMap} phone={spDecision} alt={SP_MAP_ALT} />, wide: true },
  'openlayers-poc': { figure: <Img src={map} phone={mapDetail} alt={MAP_ALT} />, caption: OSM },
};

/** Pictures on project pages. Most come from the project's own repository. */
export const visuals: Partial<Record<string, Visual>> = {
  temmo: {
    figure: (
      <>
        <div className="pair">
          <Img src={temmoAsk} alt="Phone view of temmo: the agent asks to run npm test, with Allow and Deny buttons." />
          <Img src={temmoAllowed} alt="The same chat a moment later: the request is marked answered." />
        </div>
        <Video
          src={temmoVideo}
          poster={temmoPoster}
          label="Demo of temmo on a phone, 30 seconds, no sound. Someone asks for a calculator app, answers the agent’s question, allows a commit and gets a picture of the result."
        />
      </>
    ),
    caption: 'First, answering an agent with made-up work. Then the demo from the repo, where two agents build a small calculator (30 seconds, no sound).',
  },
  oncebitten: {
    figure: flow,
    caption: 'What happens when a mistake repeats. Replay is where the draft gets tested on examples.',
  },
  wteam: {
    figure: (
      <Video
        src={wteamVideo}
        poster={wteamPoster}
        label="Terminal recording of wteam, 20 seconds, no sound. Four tickets are added, workers and reviewers pick them up, and all four end as done."
      />
    ),
    caption: 'Four tickets going through. The agents in this recording are scripted stand-ins, so the token counts mean nothing.',
    wide: true,
  },
  openmem: {
    figure: memoryDiagram,
    wide: true,
  },
  'HAL-Predictor': { figure: halCards, caption: 'Two games from the private site, with made-up numbers.', wide: true },
  'smarter-compact': {
    figure: (
      <>
        <Themed
          light={<Video src={compactVideo} poster={compactPoster} label={COMPACT_LABEL} />}
          dark={<Video src={compactVideoDark} poster={compactPosterDark} label={COMPACT_LABEL} />}
        />
        <Themed
          light={<Video src={scratchVideo} poster={scratchPoster} label={SCRATCH_LABEL} />}
          dark={<Video src={scratchVideoDark} poster={scratchPosterDark} label={SCRATCH_LABEL} />}
        />
      </>
    ),
    caption: 'First, what stays in the prompt and what gets moved out. Then the scratchpad: notes the agent keeps, which stay in the prompt after a trim.',
    wide: true,
  },
  'local-bnb': {
    figure: (
      <>
        <Img src={bnbWide} alt={BNB_ALT} />
        <div className="pair">
          <FullSize src={bnbPhoto} alt="Phone view of a rental site: Heron Point Cottage, with a drawing of a cottage by a lake" />
          <FullSize
            src={bnbCalendar}
            alt="Its calendar for June 2027. Red, crossed-out days are booked on Airbnb, blue days are booked privately, plain days are free."
          />
        </div>
      </>
    ),
    caption: 'The cottage and the bookings are made up. Red days are Airbnb, blue days are private.',
  },
  switchplinth: {
    figure: (
      <>
        <FullSize src={spMap} phone={spDecision} alt={SP_MAP_ALT} />
        <Img
          src={spChanges}
          alt="List of changes after switching from Kafka to SQS: parts and relationships added and removed, and one requirement that is no longer met."
        />
        <div className="pan">
          <FullSize
            src={spPipeline}
            alt="Diagram of the pipeline, from Markdown files through extraction and validation to decision records in YAML, then to the map, search and tools."
          />
        </div>
      </>
    ),
    caption: 'The sample food delivery project with SQS picked instead of Kafka, the list of what that changes, and how the docs get turned into decisions.',
    wide: true,
  },
  'openlayers-poc': {
    figure: <FullSize src={map} phone={mapDetail} alt={MAP_ALT} />,
    caption: <>The small sample, with made-up sites around Houston. {OSM}</>,
    wide: true,
  },
  'powerline-claude': {
    figure: (
      <>
        <StatusLines width="wide" />
        <StatusLines width="narrow" />
        <FullSize
          src={widths}
          phone={widthsNarrow}
          alt="One status line in terminals from 160 down to 40 columns. As it narrows, the time, effort, cost and branch disappear and the path gets shorter."
        />
      </>
    ),
    caption: 'Four themes, and a bar that gets shorter as the terminal does.',
    wide: true,
  },
};
