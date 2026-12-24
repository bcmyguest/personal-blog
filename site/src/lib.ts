const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Path on this site, including the configured base path. */
export const href = (path = ''): string => `${BASE}${path}`;

/** Post dates are calendar days, so they are formatted in UTC. */
export const day = (date: Date) => ({
  iso: date.toISOString().slice(0, 10),
  text: date.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }),
});
