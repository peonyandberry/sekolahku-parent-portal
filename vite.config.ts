// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  // GitHub Pages serves this repository from a subdirectory, not the domain root.
  // Keep the regular root path for Lovable and local development.
  vite: {
    base: isGitHubPagesBuild ? "/sekolahku-parent-portal/" : "/",
    optimizeDeps: {
      include: [
        "@radix-ui/react-accordion",
        "@radix-ui/react-checkbox",
        "@radix-ui/react-dialog",
        "@radix-ui/react-slot",
        "class-variance-authority",
        "clsx",
        "date-fns",
        "date-fns/locale",
        "lucide-react",
        "sonner",
        "tailwind-merge",
      ],
    },
  },

  // GitHub Pages is static hosting, so generate a browser application shell
  // instead of deploying the Nitro server. Lovable keeps its normal server build.
  nitro: isGitHubPagesBuild ? false : undefined,

  tanstackStart: {
    server: { entry: "server" },
    spa: {
      enabled: isGitHubPagesBuild,
      prerender: {
        outputPath: "/index.html",
      },
    },
  },
});
