/**
 * fetch for other companies' servers, called from the middleware.
 *
 * Next marks every request its middleware makes with "x-middleware-subrequest",
 * to stop a site from calling itself forever. PayPal's firewall refuses any
 * request that carries the mark, because attackers send it too. Next adds it
 * after we hand the headers over, so these headers do not accept it.
 */
const MARK = "x-middleware-subrequest";

export function fetchOutside(url: string, init: RequestInit): Promise<Response> {
  const headers = new Headers(init.headers);
  const set = headers.set.bind(headers);
  headers.set = (name, value) => {
    if (name.toLowerCase() !== MARK) set(name, value);
  };
  // Next replaces init.headers with a copy of its own. Keep ours.
  const fixed = Object.defineProperty({ ...init }, "headers", {
    enumerable: true,
    get: () => headers,
    set: () => {},
  });
  return fetch(url, fixed);
}
