import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Multi-page build: each project detail page is a real HTML file,
// so it works on any static host without a client-side router.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        jobos: resolve(import.meta.dirname, "projects/jobos.html"),
        numra: resolve(import.meta.dirname, "projects/numra.html"),
      },
    },
  },
});
