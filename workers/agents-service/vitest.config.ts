import { defineConfig } from "vitest/config";
import { cloudflareTest } from "@cloudflare/vitest-plugin";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        bindings: {
          AGENT_SHARED_SECRET: "test-secret",
          ALLOWED_ORIGIN: "https://akaiv.localhost",
        },
      },
    }),
  ],
  test: {
    include: ["test/**/*.test.ts"],
  },
});
