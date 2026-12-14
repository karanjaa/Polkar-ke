// Deletes dist/ before every build.
//
// Why this exists: Cloudflare Workers Builds restores a "build output cache"
// between deployments. Files from an older build can survive that restore and
// get uploaded with the new manifest — which is how a deleted `_redirects`
// kept reappearing and failing the deploy with
// "Invalid _redirects configuration: Infinite loop detected".
//
// Wiping the directory first makes every build start from nothing, so the
// uploaded assets always match the commit being built.
import { existsSync, rmSync } from 'node:fs'

const OUT_DIR = 'dist'

if (existsSync(OUT_DIR)) {
  rmSync(OUT_DIR, { recursive: true, force: true })
  console.log(`[clean-dist] removed ${OUT_DIR}/`)
} else {
  console.log(`[clean-dist] no ${OUT_DIR}/ to remove`)
}
