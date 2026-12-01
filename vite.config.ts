import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  run: {
    cache: {
      remote: {
        url: "https://vp-rc-grok-cache.wan9chi.workers.dev/projects/demo",
      },
    },
    tasks: {
      lint: "vp lint",
      build: "vp build",
      test: "vp test run",
    },
  },
});
