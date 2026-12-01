// One facility, /facilities/<slug>: the other side of the many-to-many. It lists every reading room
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
