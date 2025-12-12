// app/events/[id]/page.tsx
'use client'
import Link from 'next/link'
import { SAMPLE_EVENTS } from '../../../data/sampleEvents'

export default function EventPage({ params }: { params: { id: string } }) {
  const id = params.id
  const ev = SAMPLE_EVENTS.find(e => e.id === id)

  if (!ev) {
    return (
      <main className="max-w-xl mx-auto p-4">
        <div className="text-center">Event not found</div>
        <div className="mt-4">
          <Link href="/" className="text-indigo-600">Back</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-xl mx-auto p-4">
      <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
        {ev.image && <img src={ev.image} alt={ev.title} className="w-full h-56 object-cover" />}
        <div className="p-4">
          <h1 className="text-2xl font-semibold mb-2">{ev.title}</h1>
          <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">{ev.style.join(', ')}</div>
          <div className="space-y-2 text-sm">
            <div><strong>When:</strong> {ev.time}</div>
            {ev.address && <div><strong>Where:</strong> {ev.address}</div>}
            <div><strong>Venue:</strong> {ev.venue}</div>
            <div><strong>Price:</strong> {ev.price ?? 'Free'}</div>
            <div><strong>Description:</strong> {ev.description}</div>
          </div>

          <div className="mt-4 flex gap-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.address ?? ev.venue)}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg border bg-white dark:bg-[#0b0b0f] border-gray-200 dark:border-gray-800"
            >
              Open in Maps
            </a>
            <a
              href="#"
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
            >
              Add to calendar
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Link href="/" className="text-indigo-600">← Back to events</Link>
      </div>
    </main>
  )
}
