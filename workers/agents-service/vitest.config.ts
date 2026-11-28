import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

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
});

