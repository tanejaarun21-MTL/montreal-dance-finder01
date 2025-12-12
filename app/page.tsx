// app/page.tsx
'use client'
import { useMemo, useState } from 'react'
import EventCard from '../components/EventCard'
import FilterBar from '../components/FilterBar'
import Link from 'next/link'
import { SAMPLE_EVENTS } from '../data/sampleEvents'

export interface EventItem {
  id: string
  title: string
  style: string[]
  venue: string
  time: string
  price?: string
  image?: string
  description?: string
  is_outdoor?: boolean
  address?: string
}

export default function HomePage() {
  const styles = ['Salsa','Bachata','Kizomba','Zouk','Tango','Swing','Afrobeats','Outdoor']

  const [selected, setSelected] = useState<string[]>([])
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase()
    return SAMPLE_EVENTS.filter(ev => {
      if (selected.length > 0) {
        const matchesStyle = selected.every(sel => ev.style.map(x => x.toLowerCase()).includes(sel.toLowerCase()))
        if (!matchesStyle) return false
      }
      if (!s) return true
      return (ev.title + ' ' + (ev.description || '') + ' ' + ev.venue).toLowerCase().includes(s)
    })
  }, [selected, search])

  return (
    <main className="max-w-xl mx-auto p-4">
      <div className="mt-4">
        <div className="mb-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events, venue, description..."
            className="w-full rounded-lg border border-gray-200 dark:border-gray-800 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white dark:bg-[#0b0b0f]"
          />
        </div>

        <FilterBar styles={styles} selected={selected} setSelected={setSelected} />

        <div className="mt-6 space-y-4">
          {filtered.length === 0 && (
            <div className="text-center text-slate-500 dark:text-slate-400">No events found — try removing filters.</div>
          )}

          {filtered.map(ev => (
            <Link key={ev.id} href={`/events/${ev.id}`} className="block">
              <EventCard event={ev} />
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
