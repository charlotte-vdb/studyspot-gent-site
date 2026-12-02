// The study rooms, /rooms, with a filter in the address: /rooms?facility=power-sockets lists only the
// rooms that have that facility. The filter is a plain form that sends with GET, so it works without
// JavaScript, the Back button returns to it, and a filtered list can be bookmarked or shared.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Study rooms',
  description: 'The study rooms of StudyspotGent, with their campus, opening hours and facilities.',
}

// The address's ?facility=... (Next.js passes it; a test may call the page without it).
type Props = { searchParams?: Promise<{ facility?: string }> }

export default async function RoomsPage({ searchParams }: Props = {}) {
  const { facility = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })
  // The choices for the filter, and the one chosen (none when the address names no known facility).
  const choices = (await payload.find({ collection: 'facilities', sort: 'name', depth: 0, limit: 100 })).docs
  const chosen = choices.find((item) => item.slug === facility)
  // depth 1: each room comes with its campus and its facilities, so the list can name them.
  const rooms = (
    await payload.find({
      collection: 'clinics',
      where: chosen ? { facilities: { in: [chosen.id] } } : {},
      sort: 'name',
      depth: 1,
      limit: 100,
    })
  ).docs

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title="Study rooms" intro="Find a study room with what you need, then reserve a seat on its page." />

      <form method="get" className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="facility">Facility</Label>
          <NativeSelect id="facility" name="facility" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">Any facility</NativeSelectOption>
            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit">Show rooms</Button>
      </form>

      {/* role="status": a screen reader reads out how many rooms the filter left. */}
      <p role="status" className="font-semibold">
        {chosen ? `Study rooms with ${chosen.name}: ${rooms.length}` : `All study rooms: ${rooms.length}`}
      </p>

      {rooms.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">The study rooms open soon</p>
          <p>When they open, you can reserve a study seat on this page for a time slot.</p>
        </Notice>
      ) : rooms.length === 0 ? (
        <Notice tone="warning" label="No room" className="max-w-3xl">
          <p>No study room matches this filter.</p>
          <ButtonLink href="/rooms" variant="secondary" className="mt-2 w-fit">Show all study rooms</ButtonLink>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {rooms.map((room) => {
            const campus = typeof room.library === 'object' && room.library ? room.library.name : null
            const facilities = (room.facilities ?? []).flatMap((f) => (typeof f === 'object' && f ? [f.name] : []))
            return (
              <li key={room.id} className="grid">
                <FramedCard title={room.name} href={`/rooms/${room.slug}`} accent="coral" headingLevel="h2">
                  <p className="font-semibold">
                    {campus ? `${campus} · ` : ''}
                    {room.openingHours}
                  </p>
                  {facilities.length > 0 && <p>Facilities: {facilities.join(', ')}</p>}
                  <p>{room.summary}</p>
                  <ButtonLink href={`/rooms/${room.slug}`} className="w-fit">Book a time slot</ButtonLink>
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
