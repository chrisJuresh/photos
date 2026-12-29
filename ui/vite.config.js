import { statSync } from "node:fs";
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

// `.git` is a directory only in the main checkout. A build there leaves the bundles changed
// under everybody, and the next update of that checkout stops on them.
if (statSync(new URL("../.git", import.meta.url), { throwIfNoEntry: false })?.isDirectory()) {
  throw new Error("This is the main checkout. Build in a worktree; see CLAUDE.md, Landing a change.");
}

// Builds straight into the directory the Python server already serves, under
// fixed unhashed names, and never empties it -- index.html lives there and is
// hand-written, not generated.
//
// The three outputs are committed. They are the only build artefacts in the
// repository and they are here so that `python -m photolib.grid` works from a
// clean checkout without a node toolchain; the source of truth is ui/src.
export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: "../photolib/static",
    emptyOutDir: false,
    target: "es2022",
    cssCodeSplit: false,
    lib: {
      entry: { bundle: "src/main.js", cards: "src/cards.js" },
      formats: ["es"],
      fileName: (_, name) => name + ".js",
    },
    rollupOptions: {
      output: {
        assetFileNames: (asset) =>
          asset.names?.some((name) => name.endsWith(".css"))
            ? "bundle.css"
            : "[name][extname]",
      },
    },
  },
});
