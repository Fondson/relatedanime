import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";
import { bindings, defineConfig, defineWorker } from "cf/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: "relatedanime",
    entrypoint: "./src/worker/entry.ts",
    compatibilityDate: "2026-12-09",
    domains: ["relatedanime.com", "www.relatedanime.com"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      API_URL: bindings.text('https://api.relatedanime.com'),
    },
  }),
});
