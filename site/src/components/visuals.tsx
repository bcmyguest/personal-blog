import type { ReactNode } from 'react';
import type { ImageMetadata } from 'astro';
import bnbCalendar from '../assets/bnb-calendar.webp';
import bnbPhoto from '../assets/bnb-photo.webp';
import map from '../assets/map.webp';
import mapDetail from '../assets/map-detail.webp';
import mapSites from '../assets/map-sites.webp';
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
import compactPoster from '../assets/smarter-compact-poster.webp';
import compactPosterDark from '../assets/smarter-compact-poster-dark.webp';
import compactVideo from '../assets/smarter-compact.mp4?url';
import spMap from '../assets/switchplinth-map.webp';
import temmoVideo from '../assets/temmo-demo.mp4?url';
import temmoPoster from '../assets/temmo-poster.webp';
import temmoQuestion from '../assets/temmo-question.webp';
import wteamVideo from '../assets/wteam-demo.mp4?url';
import wteamPoster from '../assets/wteam-poster.webp';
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

const MAP_ALT = 'Map of the Texas coast around Houston. Blue squares are observed areas and coloured dots are sites, such as wells and pipeline junctions.';
const MEMORY_ALT =
  'Diagram. Repos, notes, papers and feeds go through the openmem indexer into one memory provider (Hindsight, mem0 or Cognee). Claude Code, Codex, Cursor and OpenCode reach it through openmem’s MCP tools.';
const FLOW_ALT = 'Flowchart. A repeated mistake is triaged. If it can be a rule, a draft is written as proposed and replayed, and ends up proven or unproven. If not, it is queued as a finding.';
const COMPACT_LABEL = 'Animated diagram, 14 seconds, no sound. The context fills up, the oldest messages move to a saved transcript, and a short pointer stays in their place.';

/** Small pictures under a note on the home page. */
export const previews: Partial<Record<string, ReactNode>> = {
  temmo: <Img src={temmoQuestion} alt="An agent’s question in temmo: should C clear only the last entry, or everything? There is a button for each answer." />,
  switchplinth: <Img src={spDecision} alt="One decision in switchplinth, with Apache Kafka not selected and Amazon SQS selected." />,
  'openlayers-poc': (
    <>
      <Img src={mapSites} alt="Map with blue squares for observed areas and coloured dots for sites." />
      <small>Map data © OpenStreetMap contributors</small>
    </>
  ),
};

/** Pictures on project pages. Most come from the project's own repository. */
export const visuals: Partial<Record<string, Visual>> = {
  temmo: {
    figure: (
      <Video
        src={temmoVideo}
        poster={temmoPoster}
        label="Demo of temmo on a phone, 30 seconds, no sound. Someone asks for a calculator app, answers the agent’s question, allows a commit and gets a picture of the result."
      />
    ),
    caption: 'The demo from the repo: two agents build a small calculator. 30 seconds, no sound.',
  },
  oncebitten: {
    figure: <Themed light={<Img src={onceFlow} alt={FLOW_ALT} />} dark={<Img src={onceFlowDark} alt={FLOW_ALT} />} />,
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
    caption: 'Four tickets going through. The agents in this recording are scripted stand-ins, so ignore the token counts.',
    wide: true,
  },
  openmem: {
    figure: (
      <Themed light={<Img src={memoryWide} phone={memory} alt={MEMORY_ALT} />} dark={<Img src={memoryWideDark} phone={memoryDark} alt={MEMORY_ALT} />} />
    ),
    wide: true,
  },
  'smarter-compact': {
    figure: (
      <Themed
        light={<Video src={compactVideo} poster={compactPoster} label={COMPACT_LABEL} />}
        dark={<Video src={compactVideoDark} poster={compactPosterDark} label={COMPACT_LABEL} />}
      />
    ),
    caption: 'A 14 second animation of what stays in the prompt and what gets moved out.',
    wide: true,
  },
  'local-bnb': {
    figure: (
      <div className="pair">
        <FullSize src={bnbPhoto} alt="Phone view of a rental site: Heron Point Cottage, with a drawing of a cottage by a lake" />
        <FullSize src={bnbCalendar} alt="Its calendar for June 2027. Red, crossed-out days are booked on Airbnb, blue days are booked privately, plain days are free." />
      </div>
    ),
    caption: 'The cottage and the bookings are made up. Red days are Airbnb, blue days are private.',
  },
  switchplinth: {
    figure: <FullSize src={spMap} phone={spDecision} alt="Map of a food delivery system with a side panel. In the panel, event delivery has been switched from Apache Kafka to Amazon SQS." />,
    caption: 'The sample food delivery project, with SQS picked instead of Kafka.',
    wide: true,
  },
  'openlayers-poc': {
    figure: <FullSize src={map} phone={mapDetail} alt={MAP_ALT} />,
    caption: (
      <>
        The small sample, with made-up sites around Houston. Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors.
      </>
    ),
    wide: true,
  },
  'powerline-claude': {
    figure: (
      <>
        <StatusLines width="wide" />
        <StatusLines width="narrow" />
        <FullSize src={widths} phone={widthsNarrow} alt="One status line in terminals from 160 down to 40 columns. As it narrows, the time, effort, cost and branch disappear and the path gets shorter." />
      </>
    ),
    caption: 'Four themes, and a bar that gets shorter as the terminal does.',
    wide: true,
  },
};
