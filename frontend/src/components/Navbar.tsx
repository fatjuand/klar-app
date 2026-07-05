'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/visa-selector', label: 'Visa' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/checklist', label: 'Checklist' },
  { href: '/finance', label: 'Finanzas' },
  { href: '/faq', label: 'FAQ' },
  { href: '/profile', label: 'Mi Proceso' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-4xl mx-auto flex items-center justify-between px-6 py-3">
        <Link href="/" className="text-xl font-bold text-klar-blue">
          Klar
        </Link>

        <div className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-klar-orange/10 text-klar-orange font-medium'
                    : 'text-klar-gray-text hover:text-klar-blue hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
