// components/EventCard.tsx
import { EventItem } from '../app/page'

export default function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="flex gap-4 items-start p-4 bg-white dark:bg-[#050507] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="w-28 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-900">
        {event.image ? (
          // Next.js Image could be used but to keep simple we use img tag
          // optionally replace with <Image ... /> if you add remote/domains config
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-slate-500">
            {event.style[0]}
          </div>
        )}
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-base mb-1">{event.title}</h3>
        <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">{event.style.join(', ')}</div>
        <div className="text-sm text-slate-700 dark:text-slate-200">{event.venue}</div>
        <div className="text-sm text-slate-700 dark:text-slate-200">{event.time}</div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="text-xs px-2 py-1 rounded-full border border-gray-200 dark:border-gray-800 text-slate-600 dark:text-slate-300">
              {event.price ?? 'Free'}
            </span>
            {event.is_outdoor && (
              <span className="text-xs px-2 py-1 rounded-full border border-gray-200 dark:border-gray-800 text-slate-600 dark:text-slate-300">
                Outdoor
              </span>
            )}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Tap for details</div>
        </div>
      </div>
    </article>
  )
}
