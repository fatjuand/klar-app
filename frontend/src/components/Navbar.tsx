'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'

const NAV_ITEMS = [
  { href: '/visa-selector', label: 'Visa' },
  { href: '/roadmap', label: 'Mi Ruta' },
  { href: '/timeline', label: 'Fechas' },
  { href: '/checklist', label: 'Documentos' },
  { href: '/finance', label: 'Finanzas' },
  { href: '/empleo', label: 'Empleo' },
  { href: '/citas', label: 'Citas' },
  { href: '/faq', label: 'Preguntas' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, signOut, loading, isConfigured } = useAuth()

  return (
    <nav className="sticky top-0 z-50 bg-klar-cream/95 backdrop-blur-sm border-b border-klar-sand/50">
      <div className="max-w-4xl mx-auto flex items-center justify-between px-6 py-3">
        <Link href="/" className="text-xl font-bold text-klar-blue">
          Klar
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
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

          {/* Auth button */}
          {!loading && isConfigured && (
            user ? (
              <div className="flex items-center gap-2 ml-2">
                <Link
                  href="/profile"
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    pathname === '/profile'
                      ? 'bg-klar-orange/10 text-klar-orange font-medium'
                      : 'text-klar-gray-text hover:text-klar-blue hover:bg-gray-50'
                  }`}
                >
                  Mi Proceso
                </Link>
                <button
                  onClick={() => signOut()}
                  className="text-xs text-klar-gray-text hover:text-critical px-2 py-1"
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="ml-2 px-4 py-1.5 bg-klar-orange text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors"
              >
                Entrar
              </Link>
            )
          )}
          {/* Fallback: show Mi Proceso link when auth is not configured */}
          {!isConfigured && (
            <Link
              href="/profile"
              className={`ml-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                pathname === '/profile'
                  ? 'bg-klar-orange/10 text-klar-orange font-medium'
                  : 'text-klar-gray-text hover:text-klar-blue hover:bg-gray-50'
              }`}
            >
              Mi Proceso
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-klar-blue"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-klar-sand/50 bg-klar-cream px-6 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-klar-orange/10 text-klar-orange font-medium'
                    : 'text-klar-gray-text hover:text-klar-blue hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            )
          })}

          {/* Mobile auth */}
          {!loading && isConfigured && (
            user ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm text-klar-blue font-medium hover:bg-gray-50"
                >
                  Mi Proceso
                </Link>
                <button
                  onClick={() => { signOut(); setMobileOpen(false) }}
                  className="block w-full text-left px-4 py-2 rounded-lg text-sm text-critical hover:bg-red-50"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 rounded-lg text-sm bg-klar-orange text-white font-medium text-center"
              >
                Entrar / Registrarse
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  )
}
