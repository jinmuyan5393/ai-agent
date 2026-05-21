import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const edgeCandidates = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
];

const useEdgeChannel = edgeCandidates.some((path) => existsSync(path));

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:4173",
    trace: "on-first-retry",
  },
  webServer: {
    command: "pnpm exec vite --host 127.0.0.1 --port 4173",
    port: 4173,
    reuseExistingServer: true,
    timeout: 120000,
  },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        ...devices["Desktop Chrome"],
        ...(useEdgeChannel ? { channel: "msedge" as const } : {}),
      },
    },
  ],
});
