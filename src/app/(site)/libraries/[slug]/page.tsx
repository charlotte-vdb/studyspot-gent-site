// One library, /libraries/<slug>: its address, its opening hours and its reading rooms.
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
