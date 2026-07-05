'use client'

import { useState } from 'react'
import Link from 'next/link'

const SECTORS = [
  {
    id: 'it',
    name: 'IT / Software',
    icon: '💻',
    demand: 'Muy alta',
    demandColor: 'text-success',
    languages: 'Inglés suficiente en muchas empresas',
    salary: '€55.000 — €85.000',
    platforms: ['LinkedIn', 'StepStone', 'Berlin Startup Jobs', 'Stack Overflow Jobs', 'Relocate.me'],
    tips: [
      'El mercado IT en Alemania tiene déficit de ~150.000 profesionales',
      'Empresas como SAP, Siemens, BMW buscan activamente',
      'Startups de Berlín suelen contratar en inglés',
      'Salarios más altos en Múnich y Frankfurt, más calidad de vida en Berlín/Leipzig',
    ],
  },
  {
    id: 'engineering',
    name: 'Ingeniería',
    icon: '⚙️',
    demand: 'Alta',
    demandColor: 'text-success',
    languages: 'Alemán B1+ recomendado',
    salary: '€50.000 — €75.000',
    platforms: ['StepStone', 'Indeed.de', 'Ingenieur.de', 'LinkedIn'],
    tips: [
      'Ingeniería mecánica, eléctrica y automotriz son las más demandadas',
      'Empresas automotrices (BMW, Volkswagen, Bosch) contratan ingenieros internacionales',
      'El título debe estar reconocido (Anabin) para puestos que requieren "Ingenieur"',
      'Alemán B2 abre muchas más puertas en este sector',
    ],
  },
  {
    id: 'health',
    name: 'Salud / Medicina',
    icon: '🏥',
    demand: 'Muy alta',
    demandColor: 'text-success',
    languages: 'Alemán B2-C1 obligatorio',
    salary: '€45.000 — €90.000',
    platforms: ['Stepstone', 'Medi-Jobs.de', 'Doctari', 'PraktischArzt'],
    tips: [
      'Enfermeros y médicos tienen visa fast-track en muchos casos',
      'Se requiere reconocimiento del título + examen de idioma médico (Fachsprachprüfung)',
      'Hospitales ofrecen contratos antes de llegar si tienes las certificaciones',
      'El proceso de reconocimiento puede tomar 6-12 meses — empieza temprano',
    ],
  },
  {
    id: 'finance',
    name: 'Finanzas / Consultoría',
    icon: '📊',
    demand: 'Media-Alta',
    demandColor: 'text-warning',
    languages: 'Inglés + Alemán B1',
    salary: '€55.000 — €95.000',
    platforms: ['LinkedIn', 'eFinancialCareers', 'StepStone', 'Glassdoor.de'],
    tips: [
      'Frankfurt es el hub financiero (BCE, Deutsche Bank, grandes consultoras)',
      'Big 4 (Deloitte, PwC, EY, KPMG) contratan internacionales con frecuencia',
      'Inglés suficiente en banca de inversión, alemán necesario para banca retail',
      'MBA o CFA son valorados pero no obligatorios',
    ],
  },
  {
    id: 'trades',
    name: 'Oficios / Handwerk',
    icon: '🔧',
    demand: 'Muy alta',
    demandColor: 'text-success',
    languages: 'Alemán B1 mínimo',
    salary: '€32.000 — €50.000',
    platforms: ['Handwerkskammer', 'Indeed.de', 'Jobware', 'Arbeitsagentur'],
    tips: [
      'Electricistas, plomeros, soldadores tienen altísima demanda',
      'Se necesita reconocimiento de la formación profesional (ZAB)',
      'Muchas empresas ofrecen visa de trabajo directo si tienes experiencia',
      'El programa "Make it in Germany" facilita el proceso para oficios',
    ],
  },
  {
    id: 'creative',
    name: 'Diseño / Marketing / Creative',
    icon: '🎨',
    demand: 'Media',
    demandColor: 'text-info',
    languages: 'Inglés para startups, Alemán para agencias',
    salary: '€40.000 — €65.000',
    platforms: ['LinkedIn', 'Dribbble Jobs', 'Berlin Startup Jobs', 'The Dots'],
    tips: [
      'Berlín es el hub creativo — startups contratan en inglés',
      'Portfolio > título para la mayoría de posiciones',
      'Freelance visa es viable si tienes clientes internacionales',
      'UX/UI designers tienen buena demanda en el mercado tech',
    ],
  },
]

const CV_TIPS = [
  {
    title: 'Formato tabellarisch (tabla)',
    description: 'El CV alemán es cronología inversa en formato tabla. Máximo 2 páginas.',
    icon: '📄',
  },
  {
    title: 'Con foto profesional',
    description: 'En Alemania el CV LLEVA foto. Profesional, fondo neutro, vestimenta formal.',
    icon: '📸',
  },
  {
    title: 'Datos personales completos',
    description: 'Fecha de nacimiento, nacionalidad, estado civil. Es estándar en Alemania (no como en USA/UK).',
    icon: '👤',
  },
  {
    title: 'Educación con notas',
    description: 'Incluir nota final si es buena. Equivalencia alemana si es posible.',
    icon: '🎓',
  },
  {
    title: 'Idiomas con nivel',
    description: 'Listar cada idioma con nivel CEFR (A1-C2). Alemán siempre primero.',
    icon: '🗣️',
  },
  {
    title: 'Carta de motivación (Anschreiben)',
    description: 'Personalizada para CADA empresa. Explica por qué esa empresa + qué aportas. Max 1 página.',
    icon: '✉️',
  },
]

const SALARY_DATA = [
  { city: 'Múnich', avgSalary: 62000, costOfLiving: 2200, ratio: '⭐⭐⭐' },
  { city: 'Frankfurt', avgSalary: 60000, costOfLiving: 1900, ratio: '⭐⭐⭐⭐' },
  { city: 'Berlín', avgSalary: 52000, costOfLiving: 1600, ratio: '⭐⭐⭐⭐' },
  { city: 'Hamburgo', avgSalary: 55000, costOfLiving: 1700, ratio: '⭐⭐⭐⭐' },
  { city: 'Stuttgart', avgSalary: 58000, costOfLiving: 1800, ratio: '⭐⭐⭐⭐' },
  { city: 'Dresde', avgSalary: 45000, costOfLiving: 1200, ratio: '⭐⭐⭐⭐⭐' },
  { city: 'Leipzig', avgSalary: 44000, costOfLiving: 1100, ratio: '⭐⭐⭐⭐⭐' },
]

export default function EmpleoPage() {
  const [activeSector, setActiveSector] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'sectors' | 'cv' | 'salaries'>('sectors')

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-klar-gray-text text-sm hover:text-klar-blue mb-6 block">
          ← Inicio
        </Link>

        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Búsqueda de Empleo en Alemania
        </h1>
        <p className="text-klar-gray-text mb-8">
          Plataformas, salarios, y cómo adaptar tu CV. Todo por sector.
        </p>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            onClick={() => setActiveTab('sectors')}
            className={`flex-1 py-3 text-sm font-medium text-center border-b-2 transition-colors ${
              activeTab === 'sectors'
                ? 'border-klar-orange text-klar-orange'
                : 'border-transparent text-klar-gray-text hover:text-klar-blue'
            }`}
          >
            💼 Por sector
          </button>
          <button
            onClick={() => setActiveTab('cv')}
            className={`flex-1 py-3 text-sm font-medium text-center border-b-2 transition-colors ${
              activeTab === 'cv'
                ? 'border-klar-orange text-klar-orange'
                : 'border-transparent text-klar-gray-text hover:text-klar-blue'
            }`}
          >
            📄 Tu CV alemán
          </button>
          <button
            onClick={() => setActiveTab('salaries')}
            className={`flex-1 py-3 text-sm font-medium text-center border-b-2 transition-colors ${
              activeTab === 'salaries'
                ? 'border-klar-orange text-klar-orange'
                : 'border-transparent text-klar-gray-text hover:text-klar-blue'
            }`}
          >
            💰 Salarios por ciudad
          </button>
        </div>

        {/* Sectors tab */}
        {activeTab === 'sectors' && (
          <div className="space-y-4">
            {SECTORS.map((sector) => (
              <SectorCard
                key={sector.id}
                sector={sector}
                isExpanded={activeSector === sector.id}
                onToggle={() => setActiveSector(activeSector === sector.id ? null : sector.id)}
              />
            ))}
          </div>
        )}

        {/* CV tab */}
        {activeTab === 'cv' && (
          <div>
            <div className="bg-klar-orange/5 border border-klar-orange/20 rounded-klar p-5 mb-6">
              <p className="text-sm font-medium text-klar-orange mb-1">Dato clave:</p>
              <p className="text-klar-blue text-sm">
                El CV alemán es MUY diferente al americano/latino. Si mandas tu CV actual sin adaptarlo, 
                probablemente no te llamen. Toma 30 minutos adaptarlo bien.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CV_TIPS.map((tip) => (
                <div key={tip.title} className="border border-gray-200 rounded-klar p-4">
                  <span className="text-2xl">{tip.icon}</span>
                  <h3 className="font-medium text-klar-blue mt-2 text-sm">{tip.title}</h3>
                  <p className="text-xs text-klar-gray-text mt-1">{tip.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-klar-gray-bg rounded-klar p-6">
              <h3 className="font-semibold text-klar-blue mb-3">Herramientas recomendadas:</h3>
              <ul className="space-y-2 text-sm text-klar-gray-text">
                <li>• <strong>Europass</strong> — generador de CV en formato europeo (gratis)</li>
                <li>• <strong>Lebenslauf.de</strong> — plantillas específicas para Alemania</li>
                <li>• <strong>Canva</strong> — para CVs más creativos (sector diseño/marketing)</li>
                <li>• <strong>LinkedIn → PDF</strong> — exporta tu perfil como base y adapta</li>
              </ul>
            </div>
          </div>
        )}

        {/* Salaries tab */}
        {activeTab === 'salaries' && (
          <div>
            <p className="text-sm text-klar-gray-text mb-6">
              Salarios brutos promedio anuales (€) y costo de vida mensual. 
              El &quot;ratio&quot; indica qué tan bien se vive con ese salario en esa ciudad.
            </p>

            <div className="border border-gray-200 rounded-klar overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-4 gap-2 p-3 bg-klar-gray-bg text-xs font-semibold text-klar-blue">
                <span>Ciudad</span>
                <span>Salario bruto/año</span>
                <span>Costo vida/mes</span>
                <span>Ratio</span>
              </div>
              {/* Rows */}
              {SALARY_DATA.map((city, i) => (
                <div
                  key={city.city}
                  className={`grid grid-cols-4 gap-2 p-3 text-sm ${
                    i < SALARY_DATA.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <span className="font-medium text-klar-blue">{city.city}</span>
                  <span className="text-klar-gray-text">€{city.avgSalary.toLocaleString()}</span>
                  <span className="text-klar-gray-text">€{city.costOfLiving.toLocaleString()}/mes</span>
                  <span>{city.ratio}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-info/5 border border-info/20 rounded-klar p-4">
              <p className="text-sm text-klar-blue">
                💡 <strong>Tip:</strong> Las ciudades del este (Dresde, Leipzig) tienen menor salario 
                pero mucho menor costo de vida. El poder adquisitivo puede ser MAYOR que en Múnich.
              </p>
            </div>

            <div className="mt-4 bg-warning/5 border border-warning/20 rounded-klar p-4">
              <p className="text-sm text-klar-blue">
                ⚠️ <strong>Impuestos:</strong> En Alemania se paga ~35-42% en impuestos + seguro social. 
                Un salario bruto de €55.000 te deja ~€2.800-3.000 netos al mes.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function SectorCard({
  sector,
  isExpanded,
  onToggle,
}: {
  sector: typeof SECTORS[0]
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <div className="border border-gray-200 rounded-klar overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{sector.icon}</span>
          <div className="text-left">
            <p className="font-medium text-klar-blue">{sector.name}</p>
            <p className="text-xs text-klar-gray-text">{sector.languages}</p>
          </div>
        </div>
        <div className="text-right flex items-center gap-3">
          <div>
            <p className={`text-xs font-medium ${sector.demandColor}`}>{sector.demand}</p>
            <p className="text-xs text-klar-gray-text">{sector.salary}</p>
          </div>
          <span className="text-klar-gray-text">{isExpanded ? '▼' : '▶'}</span>
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 border-t border-gray-100 pt-3">
          {/* Platforms */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Plataformas de empleo:</p>
            <div className="flex flex-wrap gap-2">
              {sector.platforms.map((platform) => (
                <span
                  key={platform}
                  className="bg-klar-gray-bg px-3 py-1 rounded-full text-xs text-klar-blue"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div>
            <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Tips del sector:</p>
            <ul className="space-y-1">
              {sector.tips.map((tip, i) => (
                <li key={i} className="text-xs text-klar-gray-text flex gap-2">
                  <span className="text-success">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
