import { defineConfig } from 'vite'

export default defineConfig({
  // JSX is compiled by esbuild (built into Vite) instead of
  // @vitejs/plugin-react, which routes every transform through @babel.
  //
  // Why: this project lives inside a OneDrive folder, and OneDrive regularly
  // locks files inside node_modules mid-read. Babel pulls in hundreds of small
  // @babel/* files lazily on each transform, so a single locked file throws
  // "EBUSY: resource busy or locked" and the whole app fails to compile.
  // esbuild is a single native binary — nothing to lock, nothing to load.
  //
  // Trade-off: no React Fast Refresh. Editing a component triggers a full page
  // reload instead of preserving state. Worth it for a dev server that works.
  esbuild: {
    jsx: 'automatic',
  },
  server: {
    port: 5173,
    open: false,
    watch: {
      // This project lives on OneDrive. Editors write atomically (temp dir +
      // rename), and watching those temp paths crashes the dev server with
      // EBUSY mid-save. Polling sidesteps the locked-file problem entirely;
      // the project is small enough that it costs nothing noticeable.
      usePolling: true,
      interval: 400,
      ignored: ['**/*.tmpdir/**', '**/*.tmp', '**/.git/**'],
    },
  },
})
