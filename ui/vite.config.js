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
// The outputs are committed. They are the only build artefacts in the
// repository and they are here so that `python -m photolib.grid` works from a
// clean checkout without a node toolchain; the source of truth is ui/src.
//
// `--mode cards` and `--mode sw` build the two workers, each by itself: together the entries
// would share a chunk, which nothing serves and a worker cannot import. `--mode login` is what
// the sign-in page has, which is given to anybody and so is apart from the rest.
const ENTRIES = { cards: { cards: "src/cards.js" }, sw: { sw: "src/sw.js" }, login: { login: "src/login/main.js" } };

export default defineConfig(({ mode }) => ({
  plugins: [svelte()],
  build: {
    outDir: "../photolib/static",
    emptyOutDir: false,
    target: "es2022",
    cssCodeSplit: false,
    lib: {
      entry: ENTRIES[mode] ?? { bundle: "src/main.js" },
      formats: ["es"],
      fileName: (_, name) => name + ".js",
    },
    rollupOptions: {
      output: {
        assetFileNames: (asset) =>
          asset.names?.some((name) => name.endsWith(".css"))
            ? mode === "login" ? "login.css" : "bundle.css"
            : "[name][extname]",
      },
    },
  },
}));
