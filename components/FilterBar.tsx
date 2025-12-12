// components/FilterBar.tsx
'use client'
import React from 'react'

export default function FilterBar({
  styles,
  selected,
  setSelected,
}: {
  styles: string[]
  selected: string[]
  setSelected: (s: string[]) => void
}) {
  function toggle(s: string) {
    if (selected.includes(s)) setSelected(selected.filter(x => x !== s))
    else setSelected([...selected, s])
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {styles.map(s => {
        const active = selected.includes(s)
        return (
          <button
            key={s}
            onClick={() => toggle(s)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-sm border transition-all ${
              active
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-[#0b0b0f] text-slate-700 dark:text-slate-200 border-gray-200 dark:border-gray-800'
            }`}
          >
            {s}
          </button>
        )
      })}
    </div>
  )
}
