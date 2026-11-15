import { useCallback, useEffect, useState } from "react";

export type Route = "timeline" | "tree";

/**
 * Routing on the hash, deliberately.
 *
 * Path routing would need `not_found_handling: "single-page-application"` in
 * `wrangler.jsonc`, which makes *every* unmatched path return the app with a
 * 200 — including a mistyped `/silhouettes/….svg`. Asset 404s are how a bad
 * deploy gets noticed here, so trading them away to lose a `#` is a bad deal
 * for a two-view site. The hash also keeps the deploy config untouched.
 */
function readRoute(): Route {
  return window.location.hash.replace(/^#\/?/, "") === "tree" ? "tree" : "timeline";
}

export function useHashRoute(): [Route, (route: Route) => void] {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const go = useCallback((next: Route) => {
    window.location.hash = next === "tree" ? "/tree" : "/";
  }, []);

  return [route, go];
}
