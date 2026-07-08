'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'

const NAV_MAIN = [
  { href: '/visa-selector', label: 'Visa' },
  { href: '/roadmap', label: 'Mi Ruta' },
  { href: '/calculadora', label: 'Calculadora' },
  { href: '/chat', label: 'Chat IA' },
  { href: '/herramientas', label: 'Todo' },
]

const NAV_MOBILE = [
  { href: '/visa-selector', label: '🧭 Selector de Visa' },
  { href: '/roadmap', label: '🗺️ Mi Hoja de Ruta' },
  { href: '/gap-analysis', label: '🔍 ¿Qué me falta?' },
  { href: '/calculadora', label: '🧮 Calculadoras' },
  { href: '/checklist', label: '✅ Documentos' },
  { href: '/chat', label: '💬 Chat IA' },
  { href: '/llegada', label: '✈️ Ya llegué' },
  { href: '/logros', label: '🏆 Mis Logros' },
  { href: '/herramientas', label: '🛠️ Todas las herramientas' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, signOut, loading, isConfigured } = useAuth()

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-klar-sand/30">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <img src="/logo-icon.svg" alt="Klar" className="h-7 w-7" />
          <span className="text-lg font-bold text-klar-blue">Klar</span>
        </Link>

        {/* Desktop nav — clean, minimal */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_MAIN.map((item) => {
            const isActive = pathname === item.href || (item.href === '/calculadora' && pathname.startsWith('/calculadora'))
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

        {/* Right side — auth */}
        <div className="hidden md:flex items-center gap-2">
          {!loading && isConfigured && (
            user ? (
              <UserMenu user={user} signOut={signOut} pathname={pathname} />
            ) : (
              <Link
                href="/auth"
                className="px-4 py-1.5 bg-klar-orange text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors"
              >
                Entrar
              </Link>
            )
          )}
          {!isConfigured && (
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
        <div className="md:hidden border-t border-klar-sand/30 bg-white px-6 py-4 space-y-1">
          {NAV_MOBILE.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-klar-orange/10 text-klar-orange font-medium'
                    : 'text-klar-gray-text hover:text-klar-blue hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            )
          })}

          <div className="border-t border-klar-sand/30 pt-2 mt-2">
          {/* Mobile auth */}
          {!loading && isConfigured && (
            user ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm text-klar-blue font-medium hover:bg-gray-50"
                >
                  👤 Mi Proceso
                </Link>
                <button
                  onClick={() => { signOut(); setMobileOpen(false) }}
                  className="block w-full text-left px-4 py-2 rounded-lg text-sm text-critical hover:bg-red-50"
                >
                  🚪 Cerrar sesión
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
        </div>
      )}
    </nav>
  )
}

function UserMenu({ user, signOut, pathname }: { user: any; signOut: () => void; pathname: string }) {
  const [open, setOpen] = useState(false)
  const initial = (user.email?.[0] || 'U').toUpperCase()
  const displayName = user.email?.split('@')[0] || 'Usuario'

  return (
    <div className="relative ml-2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-gray-50 transition-colors"
      >
        {/* Avatar */}
        <div className="w-7 h-7 rounded-full bg-klar-orange text-white flex items-center justify-center text-xs font-bold">
          {initial}
        </div>
        <span className="text-xs text-klar-gray-text hidden lg:inline">{displayName}</span>
        <span className="text-[10px] text-klar-gray-text">{open ? '▲' : '▼'}</span>
      </button>

      {/* Dropdown */}
      {open && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          {/* Menu */}
          <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-klar-sand/50 rounded-klar shadow-lg z-50 py-1">
            <div className="px-3 py-2 border-b border-klar-sand/30">
              <p className="text-xs font-medium text-klar-blue">{displayName}</p>
              <p className="text-[10px] text-klar-gray-text truncate">{user.email}</p>
            </div>
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                pathname === '/profile' ? 'text-klar-orange font-medium' : 'text-klar-blue'
              }`}
            >
              👤 Mi Proceso
            </Link>
            <Link
              href="/pricing"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm text-klar-blue hover:bg-gray-50 transition-colors"
            >
              ⭐ Mi Plan
            </Link>
            <div className="border-t border-klar-sand/30 mt-1 pt-1">
              <button
                onClick={() => { signOut(); setOpen(false) }}
                className="block w-full text-left px-3 py-2 text-sm text-critical hover:bg-red-50 transition-colors"
              >
                🚪 Cerrar sesión
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
