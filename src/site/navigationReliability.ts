/** Bound waits without cancelling shared asset requests; callers invalidate stale navigation work. */
export function withDeadline<T>(work: Promise<T>, milliseconds: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Loading timed out. Please retry.')), milliseconds);
    work.then(value => { clearTimeout(timer); resolve(value); }, error => { clearTimeout(timer); reject(error); });
  });
}
export const NAVIGATION_LIMITS = { route: 12000, decoration: 3000, closing: 3500, opening: 4000, handoff: 15000 };
/** Compare the full route, including removing an old query string. */
export const routeIdentity = (pathname: string, search = '') => `${pathname.replace(/\/+$/, '') || '/'}${search}`;
