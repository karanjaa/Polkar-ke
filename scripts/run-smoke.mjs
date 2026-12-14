// Bundles the render smoke test with esbuild, then executes it.
//
// IMPORTANT: this script WRITES a generated bundle into .smoke/. That file is
// throwaway build output — never edit it. Edit scripts/smoke.jsx instead.
import { build } from 'esbuild'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const outfile = path.resolve('.smoke/generated-bundle.mjs')

await build({
  entryPoints: ['scripts/smoke.jsx'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  jsx: 'automatic',
  outfile,
  logLevel: 'warning',
  // Mark the output as untouchable, so anyone who opens it knows where to go.
  banner: {
    js: [
      '/* ============================================================',
      '   GENERATED FILE -- DO NOT EDIT.',
      '   Rebuilt from scripts/smoke.jsx on every `node scripts/run-smoke.mjs`.',
      '   Any edits here are overwritten and never reach the website.',
      '   ============================================================ */',
    ].join('\n'),
  },
  // React and the router are CommonJS here. Bundling them into ESM output breaks
  // on their internal `require()` calls, so let Node load them natively.
  external: ['react', 'react-dom', 'react-dom/server', 'react-router-dom', 'react/jsx-runtime'],
})

console.log('bundle: .smoke/generated-bundle.mjs (generated — edit scripts/smoke.jsx instead)\n')

await import(pathToFileURL(outfile).href)
