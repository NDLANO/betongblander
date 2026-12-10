import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: path.resolve(projectRoot, "static"),
  base: "./",
  publicDir: path.resolve(projectRoot, "public"),
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      "@": path.resolve(projectRoot, "src"),
      "/fonts/satoshi-400.woff2": path.resolve(
        projectRoot,
        "src/assets/fonts/Satoshi-Variable.woff2",
      ),
      "/fonts/satoshi-500.woff2": path.resolve(
        projectRoot,
        "src/assets/fonts/Satoshi-Variable.woff2",
      ),
      "/fonts/satoshi-700.woff2": path.resolve(
        projectRoot,
        "src/assets/fonts/Satoshi-Variable.woff2",
      ),
    },
  },
  css: {
    transformer: "lightningcss",
  },
  build: {
    outDir: path.resolve(projectRoot, "dist-static"),
    emptyOutDir: true,
  },
});
