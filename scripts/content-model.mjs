// One-off helper for hand-in 2 (recipes R2, R4, R5, R6, R10 and a Libraries collection).
// Run once with: node scripts/content-model.mjs   It prints what it changed and then deletes itself.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const NL = String.fromCharCode(10)
let problems = 0
function edit(file, from, to) {
  const text = fs.readFileSync(file, 'utf8')
  if (!text.includes(from)) { console.log('MISSING ' + file + ': ' + from.slice(0, 70)); problems++; return }
  fs.writeFileSync(file, text.replace(from, to))
  console.log('OK      ' + file)
}
function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
  console.log('NEW     ' + file)
}

// R2, R6 and Libraries: the fields of a reading room (the clinic, under its own name).
edit('src/collections/Clinics.ts', "  slug: 'clinics'," + NL, "  slug: 'clinics'," + NL + "  labels: { singular: 'Reading room', plural: 'Reading rooms' }," + NL)
edit('src/collections/Clinics.ts', '    // Add new clinic fields here, above the time slots list, so they also show above it in /admin.' + NL,
  '    // Add new clinic fields here, above the time slots list, so they also show above it in /admin.' + NL +
  "    {" + NL +
  "      name: 'openingHours'," + NL +
  "      type: 'text'," + NL +
  "      admin: { description: 'When the room is open, for example: Mon-Fri 8:30-22:00.' }," + NL +
  "    }," + NL +
  "    { name: 'facilities', type: 'relationship', relationTo: 'facilities', hasMany: true }," + NL +
  "    { name: 'library', type: 'relationship', relationTo: 'libraries' }," + NL)

// R4: two new collections of our own topic.
write('src/collections/Facilities.ts', `import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// Something a reading room can offer, such as a silent zone or power sockets.
export const Facilities: CollectionConfig = {
  slug: 'facilities',
  labels: { singular: 'Facility', plural: 'Facilities' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    { name: 'rooms', type: 'join', collection: 'clinics', on: 'facilities' },
  ],
}
`)
write('src/collections/Libraries.ts', `import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// A library in Ghent with one or more reading rooms.
export const Libraries: CollectionConfig = {
  slug: 'libraries',
  labels: { singular: 'Library', plural: 'Libraries' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'address', type: 'text' },
    { name: 'openingHours', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'rooms', type: 'join', collection: 'clinics', on: 'library' },
  ],
}
`)
edit('src/payload.config.ts', "import { Members } from './collections/Members'" + NL, "import { Members } from './collections/Members'" + NL + "import { Facilities } from './collections/Facilities'" + NL + "import { Libraries } from './collections/Libraries'" + NL)
edit('src/payload.config.ts', 'collections: [Users, Media, Pages, Clinics, TimeSlots, Bookings, Throttle, Members],', 'collections: [Users, Media, Pages, Clinics, TimeSlots, Bookings, Facilities, Libraries, Throttle, Members],')

// R5: the address /clinics becomes /rooms.
fs.renameSync('src/app/(site)/clinics', 'src/app/(site)/rooms')
console.log('MOVED   src/app/(site)/clinics -> src/app/(site)/rooms')
function walk(dir, fn) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, fn)
    else if (/[.](ts|tsx|js|mjs|json|md)$/.test(entry.name)) fn(full)
  }
}
function replaceAllIn(dirs, pairs) {
  for (const dir of dirs) walk(dir, (file) => {
    const text = fs.readFileSync(file, 'utf8')
    let next = text
    for (const [from, to] of pairs) next = next.split(from).join(to)
    if (next !== text) { fs.writeFileSync(file, next); console.log('CHANGED ' + file) }
  })
}
replaceAllIn(['src', 'checks'], [['/clinics', '/rooms']])

// R10: the booking in our own words (the order matters).
replaceAllIn(['src'], [
  ['The repair clinic opens soon', 'The reading rooms open soon'],
  ['When it opens, you can book a time slot here and bring your bicycle for a check or a repair.', 'When they open, you can reserve a study seat here for a time slot.'],
  ['all repair clinics', 'all reading rooms'],
  ['All repair clinics', 'All reading rooms'],
  ['See the repair clinic', 'See the reading rooms'],
  ['book a repair clinic slot', 'reserve a study seat'],
  ['Book a repair clinic slot', 'Reserve a study seat'],
  ['the repair clinic bookings', 'the seat reservations'],
  ['Repair clinic', 'Reading rooms'],
  ['Let us fix it', 'Study here'],
  ['Choose a time, book it here, and bring your bicycle for a check or a repair.', 'Choose a time slot and reserve your seat here.'],
  ['About the clinic', 'About the room'],
  ['what is wrong with your bicycle', 'what you will study'],
  ['Back to the clinic', 'Back to the room'],
  ['The clinic&apos;s page', 'The room&apos;s page'],
])

// R6 and Libraries: the room page shows its library, opening hours and facilities.
const roomPage = 'src/app/(site)/rooms/[slug]/page.tsx'
edit(roomPage, "where: { slug: { equals: slug } }, depth: 0, limit: 1, joins: false })", "where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: false })")
edit(roomPage, "import { notFound } from 'next/navigation'" + NL, "import Link from 'next/link'" + NL + "import { notFound } from 'next/navigation'" + NL)
edit(roomPage, '            <dd className="font-semibold">{formatWhen(clinic)}</dd>' + NL,
  '            <dd className="font-semibold">{formatWhen(clinic)}</dd>' + NL +
  '            {clinic.openingHours && (' + NL +
  '              <>' + NL +
  '                <dt className="text-ink-soft">Open</dt>' + NL +
  '                <dd className="font-semibold">{clinic.openingHours}</dd>' + NL +
  '              </>' + NL +
  '            )}' + NL +
  "            {typeof clinic.library === 'object' && clinic.library && (" + NL +
  '              <>' + NL +
  '                <dt className="text-ink-soft">Library</dt>' + NL +
  '                <dd className="font-semibold">' + NL +
  "                  <Link href={'/libraries/' + clinic.library.slug}>{clinic.library.name}</Link>" + NL +
  '                </dd>' + NL +
  '              </>' + NL +
  '            )}' + NL)
edit(roomPage, '            <p className="max-w-(--container-reading)">{clinic.summary}</p>' + NL + '          </section>' + NL,
  '            <p className="max-w-(--container-reading)">{clinic.summary}</p>' + NL + '          </section>' + NL + NL +
  '          {(clinic.facilities ?? []).length > 0 && (' + NL +
  '            <section aria-labelledby="facilities" className="grid gap-3">' + NL +
  '              <h2 id="facilities" className="text-2xl">Facilities</h2>' + NL +
  '              <ul className="grid gap-1">' + NL +
  '                {(clinic.facilities ?? []).map((item) =>' + NL +
  "                  typeof item === 'object' ? (" + NL +
  '                    <li key={item.id}>' + NL +
  "                      <Link href={'/facilities/' + item.slug}>{item.name}</Link>" + NL +
  '                    </li>' + NL +
  '                  ) : null,' + NL +
  '                )}' + NL +
  '              </ul>' + NL +
  '            </section>' + NL +
  '          )}' + NL)

// R6: the other side of the many-to-many, and a page per library.
write('src/app/(site)/facilities/[slug]/page.tsx', `// One facility, /facilities/<slug>: the other side of the many-to-many. It lists every reading room
// that has it, read through the join on facilities (src/collections/Facilities.ts).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findFacility = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'facilities', where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: { rooms: { limit: 100 } } })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const facility = await findFacility((await params).slug)
  return facility ? { title: facility.name } : {}
}

export default async function FacilityPage({ params }: Props) {
  const facility = await findFacility((await params).slug)
  if (!facility) notFound()
  const rooms = (facility.rooms?.docs ?? []).filter((room) => typeof room === 'object')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={facility.name} intro={facility.description} />
      <section aria-labelledby="rooms" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="rooms" className="text-2xl">{rooms.length === 0 ? 'No reading room has this yet' : 'Reading rooms with ' + facility.name}</h2>
        <ul className="grid gap-1">
          {rooms.map((room) => (
            <li key={room.id}>
              <Link href={'/rooms/' + room.slug}>{room.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
`)
write('src/app/(site)/libraries/[slug]/page.tsx', `// One library, /libraries/<slug>: its address, its opening hours and its reading rooms.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findLibrary = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'libraries', where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: { rooms: { limit: 100 } } })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const library = await findLibrary((await params).slug)
  return library ? { title: library.name } : {}
}

export default async function LibraryPage({ params }: Props) {
  const library = await findLibrary((await params).slug)
  if (!library) notFound()
  const rooms = (library.rooms?.docs ?? []).filter((room) => typeof room === 'object')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={library.name} intro={library.description} />
      <dl className="grid gap-1 px-6 sm:px-10 lg:px-14">
        {library.address && (
          <>
            <dt className="text-ink-soft">Address</dt>
            <dd className="font-semibold">{library.address}</dd>
          </>
        )}
        {library.openingHours && (
          <>
            <dt className="text-ink-soft">Open</dt>
            <dd className="font-semibold">{library.openingHours}</dd>
          </>
        )}
      </dl>
      <section aria-labelledby="rooms" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="rooms" className="text-2xl">{rooms.length === 0 ? 'No reading rooms yet' : 'Reading rooms in ' + library.name}</h2>
        <ul className="grid gap-1">
          {rooms.map((room) => (
            <li key={room.id}>
              <Link href={'/rooms/' + room.slug}>{room.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
`)

fs.unlinkSync(fileURLToPath(import.meta.url))
console.log(problems === 0 ? 'Done, no problems. This helper deleted itself.' : 'Done with ' + problems + ' MISSING lines: send them to Claude. This helper deleted itself.')
