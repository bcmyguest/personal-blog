const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Path on this site, including the configured base path. */
export const href = (path = ''): string => `${BASE}${path}`;
