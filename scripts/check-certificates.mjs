// Lists every certificate image found in src/assets/certificates, grouped by folder.
// Everything in that folder is shown on the site automatically; this just lets you
// confirm the count before you push.   Run:  npm run check:certs
import { readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const root = 'src/assets/certificates'
const exts = new Set(['.webp', '.png', '.jpg', '.jpeg'])
let total = 0
for (const dir of readdirSync(root)) {
  const p = join(root, dir)
  if (!statSync(p).isDirectory()) continue
  const files = readdirSync(p).filter((f) => exts.has(extname(f).toLowerCase()))
  total += files.length
  console.log(`${dir.padEnd(18)} ${files.length}`)
}
console.log(`${'TOTAL'.padEnd(18)} ${total}`)
