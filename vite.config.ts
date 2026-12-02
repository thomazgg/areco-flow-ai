/* File: vite.config.ts */

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "environment-html",
        transformIndexHtml(html) {
          if (!isDev) return html;

          return html
            .replace(
              'href="/assets/favicon.svg"',
              'href="/assets/favicon-dev.svg"',
            )
            .replace(
              "<title>Areco Flow AI</title>",
              "<title>[DEV] Areco Flow AI</title>",
            );
        },
      },
      visualizer({
        filename: "dist/stats.html",
        open: true,
        gzipSize: true,
        brotliSize: true,
      }),
    ],

    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  };
});
