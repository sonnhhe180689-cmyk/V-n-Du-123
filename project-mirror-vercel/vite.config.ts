// vite.config.ts — Vercel deployment
// Replaces @lovable.dev/vite-tanstack-config (Cloudflare Workers only).
// All src/ application code is completely untouched.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tailwindcss(),
    tanstackStart({
      target: "vercel",
    }),
    react(),
  ],
});
