import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "src",
  plugins: [react()],
  base: "/nency-portfolio/",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});
