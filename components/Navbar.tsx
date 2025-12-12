// components/Navbar.tsx
'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/60 dark:bg-black/60 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Montreal Dance Finder
        </Link>
        <div className="text-sm text-slate-600 dark:text-slate-400">
          Free • Mobile-friendly
        </div>
      </div>
    </header>
  )
}
