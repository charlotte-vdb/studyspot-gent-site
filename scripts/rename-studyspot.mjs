// One-off helper for hand-in 1, step 3 (rename the site). Run once with: node scripts/rename-studyspot.mjs
// It changes the texts below in src/, prints what it changed, and then deletes itself.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const specific = [
  ['src/components/site/Hero.tsx', "const TAGLINE = 'Bicycle workshops on campus · a site by the Campus Cycle team'", "const TAGLINE = 'Reserve a quiet study seat in a Ghent library · a site by team 25'"],
  ['src/app/(site)/layout.tsx', "'Campus Cycle: bicycle maintenance workshops and a repair clinic at the college. A fictional example site for the course Building better websites.'", "'StudyspotGent: reserve a study seat in four libraries in Ghent, per time slot, for free. A fictional example site for the course Building better websites.'"],
  ['src/components/site/Footer.tsx', 'Bicycle repair and maintenance workshops at the college.', 'Study seats in Ghent libraries, reserved per time slot.'],
  ['src/seed/seed.ts', "'Campus Cycle is the bicycle repair service at the college. Bring your bicycle for a check or a repair.'", "'Find a quiet place to study in Ghent and reserve your seat before you leave home.'"],
  ['src/seed/seed.ts', "'Campus Cycle is a fictional bicycle repair service at a college. Two staff members run it.'", "'StudyspotGent is a made-up service of four libraries in Ghent. Students reserve a study seat per time slot, so that nobody cycles to a full library during the exams.'"],
  ['src/collections/TimeSlots.ts', 'How many bicycles can be booked in this time slot. The clinic takes 2.', 'How many seats can be reserved in this time slot.'],
]
const everywhere = [
  ['Campus Cycle', 'StudyspotGent'],
  ['Workshop B, Student Centre', 'StudyspotGent, Leesstraat 12, 9000 Gent'],
  ['hello@campuscycle.example', 'hello@studyspotgent.example'],
]

for (const [file, from, to] of specific) {
  const text = fs.readFileSync(file, 'utf8')
  if (text.includes(from)) { fs.writeFileSync(file, text.split(from).join(to)); console.log('OK      ' + file + ': ' + to.slice(0, 60)) }
  else console.log('MISSING ' + file + ': ' + from.slice(0, 60))
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (/\.(ts|tsx|js|mjs|json|md|css)$/.test(entry.name)) {
      const text = fs.readFileSync(full, 'utf8')
      let next = text
      for (const [from, to] of everywhere) next = next.split(from).join(to)
      if (next !== text) { fs.writeFileSync(full, next); console.log('RENAMED ' + full) }
    }
  }
}
walk('src')
fs.unlinkSync(fileURLToPath(import.meta.url))
console.log('Done. This helper deleted itself. Now run: node scripts/ci/leftovers.mjs')
