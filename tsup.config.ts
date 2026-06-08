import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    manager: "src/addon/manager.ts",
    preview: "src/addon/preview/highlight.ts",
    preset: "src/preset.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  external: [
    "react",
    "react-dom",
    "storybook",
    "@storybook/manager-api",
    "@storybook/preview-api",
    "@storybook/core-events",
    "@storybook/components",
  ],
  clean: true,
  outDir: "dist",
});
