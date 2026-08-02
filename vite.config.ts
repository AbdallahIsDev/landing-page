/// <reference types="vite/client" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// Vite config — Tailwind v4 runs as a first-class Vite plugin (CSS-first,
// no tailwind.config.js needed). The `@` alias keeps imports tidy and
// reviewable. React plugin is stock; no legacy plugins required.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    // R3F canvas is lazy-loaded; keep chunk warnings sane.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        // Group the 3D stack into its own cacheable chunk (function form —
        // Vite 8's output types only accept the function signature).
        manualChunks(id) {
          if (id.includes("node_modules/three") || id.includes("@react-three")) {
            return "three";
          }
        },
      },
    },
  },
});
