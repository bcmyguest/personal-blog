import type { ReactNode } from 'react';
import type { ImageMetadata } from 'astro';
import bnbCalendar from '../assets/bnb-calendar.webp';
import bnbPhoto from '../assets/bnb-photo.webp';
import bnbWide from '../assets/bnb-wide.webp';
import bnbWideCalendar from '../assets/bnb-wide-calendar.webp';
import halGame from '../assets/hal-game.webp';
import halGames from '../assets/hal-games.webp';
import map from '../assets/map.webp';
import mapCard from '../assets/map-card.webp';
import mapDetail from '../assets/map-detail.webp';
import onceDark from '../assets/oncebitten-dark.svg';
import onceLight from '../assets/oncebitten.svg';
import spChanged from '../assets/switchplinth-changed.webp';
import spChanges from '../assets/switchplinth-changes.webp';
import spDecision from '../assets/switchplinth-decision.webp';
import spPick from '../assets/switchplinth-pick.webp';
import temmoAllowed from '../assets/temmo-allowed.webp';
import temmoAsk from '../assets/temmo-ask.webp';
import temmoCard from '../assets/temmo-card.webp';
import statusline from '../data/statusline.json';

export interface Visual {
  figure: ReactNode;
  caption?: ReactNode;
  /** Short version for the home page. */
  teaser: ReactNode;
}

const Img = ({ src, alt, first }: { src: ImageMetadata; alt: string; first?: boolean }) => (
  <img src={src.src} width={src.width} height={src.height} alt={alt} decoding="async" fetchPriority={first ? 'high' : undefined} />
);

const Logo = ({ alt }: { alt: string }) => (
  <div className="logo">
    <img className="on-light" src={onceLight.src} width={200} height={200} alt={alt} />
    <img className="on-dark" src={onceDark.src} width={200} height={200} alt={alt} />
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

const cookie = <Logo alt="oncebitten logo: a cookie with a bite taken out" />;

/** Projects with a real screen or logo. The others have a summary only. */
export const visuals: Record<string, Visual> = {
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
  oncebitten: { figure: cookie, teaser: cookie },
  'local-bnb': {
    figure: (
      <div className="stack">
        <WideImg src={bnbWide} near={bnbPhoto} alt="The rental site for a made-up cottage: its name, a menu, and drawings of the cottage by a lake." />
        <WideImg src={bnbWideCalendar} near={bnbCalendar} alt="The booking calendar further down the page. Red, crossed-out days are booked on Airbnb, blue days are booked privately, and plain days are free." />
      </div>
    ),
    caption: 'The site running with a made-up cottage, drawn pictures and made-up bookings. Red days are booked on Airbnb, blue days are booked privately, the rest are free.',
    teaser: (
      <>
        <div className="screens">
          <LazyImg src={bnbPhoto} alt="Phone view of a rental site: Heron Point Cottage, with a drawing of a cottage by a lake" />
          <LazyImg src={bnbCalendar} alt="Its calendar for June 2027: booked days are red or blue, free days are plain" />
        </div>
        <p className="credit">Made-up cottage and bookings</p>
      </>
    ),
  },
  'HAL-Predictor': {
    figure: <WideImg src={halGames} near={halGame} alt="Forecast cards for two games. Green Bay Packers 64%, Chicago Bears 36%. Kansas City Chiefs 71%, Denver Broncos 29%. Each card shows the projected score and the betting line." />,
    caption: 'Two game cards from the site, filled with made-up numbers. These are not real forecasts.',
    teaser: (
      <>
        <LazyImg src={halGame} alt="Forecast card for one game: Green Bay Packers 64%, marked as the pick, Chicago Bears 36%, with the projected score below" />
        <p className="credit">Made-up numbers, not a real forecast</p>
      </>
    ),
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
  switchplinth: {
    figure: (
      <div className="stack">
        <FullSize src={spDecision} alt="One decision, event delivery for food orders, with its two options: Apache Kafka, not selected, and Amazon SQS, selected. Each option lists its reasons and source document." />
        <FullSize src={spChanges} alt="What the switch from Apache Kafka to Amazon SQS changes: parts added and removed, and one unmet requirement, because the Order Service needs replay and Amazon SQS lacks it." />
      </div>
    ),
    caption: 'Two parts of one screen, running on the repo’s sample food-delivery project. Above: Amazon SQS picked instead of Apache Kafka. Below: what that choice would change.',
    teaser: (
      <div className="stack">
        <LazyImg src={spPick} alt="One decision with two options: Apache Kafka, not selected, and Amazon SQS, selected" />
        <LazyImg src={spChanged} alt="Changes when you switch from Apache Kafka to Amazon SQS: one event stream added, one removed" />
      </div>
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
};
