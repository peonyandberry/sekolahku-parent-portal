import { QueryClient } from "@tanstack/react-query";
import { createHashHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  // GitHub Pages hosts this project under /sekolahku-parent-portal/ and does not
  // provide server-side route fallback. Hash history keeps client-side routes
  // refresh-safe without changing the normal Lovable URLs.
  const isGitHubPages = import.meta.env.BASE_URL === "/sekolahku-parent-portal/";

  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: isGitHubPages && !import.meta.env.SSR ? createHashHistory() : undefined,
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
