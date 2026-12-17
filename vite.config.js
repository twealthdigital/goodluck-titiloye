import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

// Preact (via its React compat layer) keeps the JS tiny for low end phones.
export default defineConfig({
  plugins: [preact()],
  build: { target: "es2020", cssCodeSplit: false, modulePreload: { polyfill: false } },
  ssr: { noExternal: true },
});
