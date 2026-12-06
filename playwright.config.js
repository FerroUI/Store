import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/browser",
  timeout: 90000,
  workers: 1,
  use: {
    screenshot: "only-on-failure",
    baseURL: "http://127.0.0.1:4173",
    viewport: { width: 1440, height: 1000 },
    launchOptions: {
      args: [
        "--enable-unsafe-webgpu",
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
        "--ignore-gpu-blocklist",
        ...(process.platform === "linux"
          ? [
              "--enable-features=Vulkan",
              "--use-vulkan=swiftshader",
              "--use-webgpu-adapter=swiftshader",
              "--disable-dev-shm-usage",
            ]
          : []),
      ],
    },
    ...(process.env.PLAYWRIGHT_CHROME ? { channel: "chrome" } : {}),
  },
  webServer: {
    command: "node scripts/serve.mjs",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
  },
});
