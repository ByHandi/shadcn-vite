import { tanstackRouter } from "@tanstack/router-plugin/vite";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  // Fail the build rather than ship a bundle that silently calls localhost. The
  // dev server keeps its fallback — see src/lib/api/config.ts.
  if (command === "build" && !env.VITE_API_URL?.trim()) {
    throw new Error(
      "VITE_API_URL is not set, so this build would call http://localhost:4000 in production.\n" +
        "Copy .env.example to .env (or set it in your CI/host environment) and build again.",
    );
  }

  return {
    plugins: [
      // Must come before @vitejs/plugin-react.
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        quoteStyle: "double",
        semicolons: true,
      }),
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
