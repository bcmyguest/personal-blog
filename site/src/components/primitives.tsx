import type { ReactNode } from 'react';

/** Terminal output as text. `kind` colours a line: typed command, aside, or the part to notice. */
export interface Line {
  text: string;
  kind?: 'cmd' | 'dim' | 'mark';
}

export function Capture({ lines, label }: { lines: Line[]; label: string }) {
  return (
    <pre className="cap" role="group" aria-label={label}>
      {lines.map((l, i) => (
        <span key={i} className={`ln ${l.kind ?? ''}`}>
          {l.kind === 'mark' ? <mark>{l.text}</mark> : l.text || ' '}
        </span>
      ))}
    </pre>
  );
}

export interface Step {
  title: string;
  detail?: ReactNode;
  /** The part this project does. */
  hot?: boolean;
  /** Label on the line leading to the next step. */
  then?: string;
  /** Label on a line that returns from the next step to this one. */
  back?: string;
}

export function Flow({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map((s) => (
        <li key={s.title}>
          <div className={s.hot ? 'box hot' : 'box'}>
            <strong>{s.title}</strong>
            {s.detail && <div className="detail">{s.detail}</div>}
          </div>
          {s.then && (
            <div className="edges">
              <div className="then">{s.then}</div>
              {s.back && <div className="back">{s.back}</div>}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Small left-to-right version of Flow for the home page; it stacks when narrow. */
export function Chain({ steps, label }: { steps: Pick<Step, 'title' | 'detail' | 'hot'>[]; label: string }) {
  return (
    <ol className="chain" aria-label={label}>
      {steps.map((s) => (
        <li key={s.title} className={s.hot ? 'hot' : undefined}>
          <strong>{s.title}</strong>
          <span>{s.detail}</span>
        </li>
      ))}
    </ol>
  );
}

export function Bars({ rows, label }: { rows: { name: string; value: number; hot?: boolean }[]; label: string }) {
  return (
    <ul className="bars" aria-label={label}>
      {rows.map((r) => (
        <li key={r.name}>
          <span className="bar-name">{r.name}</span>
          <span className="bar-track">
            <span className={r.hot ? 'bar hot' : 'bar'} style={{ width: `${r.value}%` }} />
          </span>
          <span className="bar-value">{r.value}%</span>
        </li>
      ))}
    </ul>
  );
}
