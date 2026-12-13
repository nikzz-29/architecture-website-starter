import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3140";
export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "artifacts/qa/pacing/results",
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 3140",
    url: baseURL,
  },
  use: { baseURL },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        reducedMotion: "reduce",
        javaScriptEnabled: false,
      },
    },
  ],
});
