import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl mb-4">🧭</p>
      <h1 className="text-2xl font-bold text-klar-blue mb-2">
        Página no encontrada
      </h1>
      <p className="text-klar-gray-text mb-8">
        Esta ruta no existe. Pero tu camino a Alemania sí.
      </p>
      <Link
        href="/"
        className="bg-klar-orange text-white font-medium px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
      >
        Volver al inicio
      </Link>
    </main>
  )
}
