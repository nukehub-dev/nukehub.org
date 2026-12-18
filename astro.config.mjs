import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import markdownNegotiation from "./src/integrations/markdown-negotiation";

// https://astro.build/config
export default defineConfig({
  site: "https://nukehub.org",
  output: "static",
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  image: {
    domains: ["github.com", "avatars.githubusercontent.com"],
  },
  integrations: [
    {
      name: "isolate-vite-cache",
      hooks: {
        "astro:config:setup"({ command, updateConfig }) {
          // A concurrent check or build must not replace lazy dependencies
          // already referenced by a running dev server.
          updateConfig({ vite: { cacheDir: `node_modules/.vite/${command}` } });
        },
      },
    },
    react(),
    mdx(),
    sitemap({
      // Keep the PWA offline fallback out of the sitemap — it should never be indexed.
      filter: (page) => page !== "https://nukehub.org/offline/",
    }),
    markdownNegotiation(),
  ],
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: "omit-fullcalendar-icon-font",
        apply: "build",
        transform(code, id) {
          // Chromium checks the embedded font against CSP even with buttonIcons disabled.
          if (!id.includes("/@fullcalendar/core/") || !code.includes("fcicons"))
            return;
          return {
            code: code.replace(/@font-face\{font-family:fcicons;[^}]*\}/g, ""),
            map: null,
          };
        },
      },
    ],
    build: {
      sourcemap: true,
    },
    optimizeDeps: {
      include: [
        "three",
        "three/addons/loaders/GLTFLoader.js",
        "@react-three/fiber",
        "@react-three/drei",
        "@react-three/postprocessing",
        "@fullcalendar/react",
        "@fullcalendar/daygrid",
        "@fullcalendar/timegrid",
        "@fullcalendar/list",
        "@fullcalendar/interaction",
      ],
      exclude: ["@resvg/resvg-js"],
      rolldownOptions: {
        transform: {
          define: {
            "process.env.NODE_ENV": JSON.stringify(
              process.env.NODE_ENV || "production",
            ),
          },
        },
      },
    },
    ssr: {
      external: ["@resvg/resvg-js"],
    },
    resolve: {
      alias: {
        "@components": "/src/components",
        "@layouts": "/src/layouts",
        "@data": "/src/data",
        "@styles": "/src/styles",
        "@lib": "/src/lib",
        "@content": "/src/content",
        "@modules": "/src/modules",
      },
    },
  },
});
