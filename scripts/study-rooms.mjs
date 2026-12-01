// One-off helper: "Reading rooms" becomes "Study rooms" on the whole site. Run once with:
// node scripts/study-rooms.mjs   It prints what it changed and then deletes itself.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const pairs = [
  ['Reading rooms', 'Study rooms'],
  ['Reading room', 'Study room'],
  ['reading rooms', 'study rooms'],
  ['reading room', 'study room'],
]
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (/[.](ts|tsx|js|mjs|json|md)$/.test(entry.name)) {
      const text = fs.readFileSync(full, 'utf8')
      let next = text
      for (const [from, to] of pairs) next = next.split(from).join(to)
      if (next !== text) { fs.writeFileSync(full, next); console.log('CHANGED ' + full) }
    }
  }
}
walk('src')
fs.unlinkSync(fileURLToPath(import.meta.url))
console.log('Done. This helper deleted itself.')
