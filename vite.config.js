import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // 単語データは localStorage に URL ごとに保存されるため、ポートを 3000 から変えないこと
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
  build: { outDir: "build" },
  test: { environment: "jsdom", globals: true, setupFiles: "./src/setupTests.js" },
});
