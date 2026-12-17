import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    globalSetup: ["tests/global-setup.ts"],
    // O build roda no globalSetup, então o timeout de setup precisa ser generoso.
    hookTimeout: 300_000,
    testTimeout: 15_000,
  },
});
