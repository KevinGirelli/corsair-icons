import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
    },
  },
  test: {
    // The icons run in the browser; the script tests opt back into node per file.
    environment: "jsdom",
    // React Native icons run on Jest with jest-expo: `pnpm native:test`.
    include: ["tests/*.test.{ts,tsx}"],
    restoreMocks: true,
  },
});
