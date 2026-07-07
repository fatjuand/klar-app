'use client'

import { useState } from 'react'
import Link from 'next/link'
import Price from '@/components/Price'

const PLATFORM_URLS: Record<string, string> = {
  'LinkedIn': 'https://www.linkedin.com/jobs/search/?location=Germany',
  'StepStone': 'https://www.stepstone.de',
  'Berlin Startup Jobs': 'https://berlinstartupjobs.com',
  'Stack Overflow Jobs': 'https://stackoverflow.com/jobs?l=Germany',
  'Relocate.me': 'https://relocate.me/search?country=germany',
  'Indeed.de': 'https://de.indeed.com',
  'Ingenieur.de': 'https://www.ingenieur.de/karriere/stellenangebote/',
  'Medi-Jobs.de': 'https://www.medi-jobs.de',
  'Doctari': 'https://www.doctari.de',
  'PraktischArzt': 'https://www.praktischarzt.de/stellenangebote/',
  'eFinancialCareers': 'https://www.efinancialcareers.de',
  'Glassdoor.de': 'https://www.glassdoor.de',
  'Handwerkskammer': 'https://www.hwk.de/jobboerse/',
  'Jobware': 'https://www.jobware.de',
  'Arbeitsagentur': 'https://www.arbeitsagentur.de/jobsuche/',
  'Dribbble Jobs': 'https://dribbble.com/jobs?location=Germany',
  'Behance Jobs': 'https://www.behance.net/joblist?country=DE',
  'Academics.de': 'https://www.academics.de/jobs',
  'Euraxess': 'https://euraxess.ec.europa.eu/jobs/search/country/germany',
  'ResearchGate Jobs': 'https://www.researchgate.net/jobs',
  'Nature Careers': 'https://www.nature.com/naturecareers',
  'Hogapage': 'https://www.hogapage.de/stellenmarkt/',
  'Hotelcareer.de': 'https://www.hotelcareer.de',
  'Gastrojobs.de': 'https://www.gastrojobs.de',
  'BauNetz Jobs': 'https://www.baunetz.de/jobs/',
  'Competitionline': 'https://www.competitionline.com/de/jobs',
  'Legalhead': 'https://www.legalhead.de',
  'Azur-Online': 'https://www.azur-online.de/stellenmarkt/',
  'AgrarJobbörse': 'https://www.agrarjobboerse.de',
  'Greenjobs.de': 'https://www.greenjobs.de',
  'Salesjob.de': 'https://www.salesjob.de',
  'WG-Gesucht': 'https://www.wg-gesucht.de',
  'HousingAnywhere': 'https://housinganywhere.com',
  'Wunderflats': 'https://wunderflats.com',
}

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
    platforms: ['LinkedIn', 'Dribbble Jobs', 'Berlin Startup Jobs', 'Behance Jobs'],
    tips: [
      'Berlín es el hub creativo — startups contratan en inglés',
      'Portfolio > título para la mayoría de posiciones',
      'Freelance visa es viable si tienes clientes internacionales',
      'UX/UI designers tienen buena demanda en el mercado tech',
    ],
  },
  {
    id: 'education',
    name: 'Educación / Academia',
    icon: '📚',
    demand: 'Media',
    demandColor: 'text-info',
    languages: 'Alemán C1 para escuelas, Inglés para universidades',
    salary: '€40.000 — €65.000',
    platforms: ['Academics.de', 'Indeed.de', 'Euraxess', 'LinkedIn'],
    tips: [
      'Universidades contratan investigadores y docentes en inglés',
      'Para enseñar en escuelas públicas se requiere alemán C1 + reconocimiento del título pedagógico',
      'Escuelas internacionales (ISB, BIS) contratan en inglés',
      'Posiciones de investigación (DAAD, Max Planck) son accesibles con doctorado',
    ],
  },
  {
    id: 'logistics',
    name: 'Logística / Supply Chain',
    icon: '🚚',
    demand: 'Alta',
    demandColor: 'text-success',
    languages: 'Alemán B1-B2 recomendado',
    salary: '€38.000 — €60.000',
    platforms: ['Indeed.de', 'StepStone', 'Jobware', 'LinkedIn'],
    tips: [
      'Amazon, DHL, DB Schenker contratan constantemente',
      'Conductores profesionales tienen demanda extrema (licencia C/CE)',
      'Supply chain managers con inglés tienen buenas opciones en multinacionales',
      'Ciudades clave: Hamburgo (puerto), Frankfurt (aeropuerto), Duisburgo (logística interior)',
    ],
  },
  {
    id: 'gastronomy',
    name: 'Gastronomía / Hostelería',
    icon: '🍳',
    demand: 'Muy alta',
    demandColor: 'text-success',
    languages: 'Alemán A2-B1 mínimo',
    salary: '€28.000 — €42.000',
    platforms: ['Hogapage', 'Hotelcareer.de', 'Indeed.de', 'Gastrojobs.de'],
    tips: [
      'Cocineros y chef especializados tienen alta demanda',
      'Propinas en Alemania son generosas (5-10% sobre el salario)',
      'Hoteles en zonas turísticas (Baviera, Baden) pagan mejor',
      'Experiencia en cocina internacional es muy valorada',
    ],
  },
  {
    id: 'science',
    name: 'Ciencias / Investigación',
    icon: '🔬',
    demand: 'Media-Alta',
    demandColor: 'text-warning',
    languages: 'Inglés suficiente (es el idioma de la ciencia)',
    salary: '€48.000 — €75.000',
    platforms: ['Euraxess', 'Academics.de', 'ResearchGate Jobs', 'Nature Careers'],
    tips: [
      'Alemania invierte ~3% del PIB en I+D — uno de los más altos del mundo',
      'Institutos Max Planck, Fraunhofer, Helmholtz contratan internacionalmente',
      'El idioma de trabajo en labs es casi siempre inglés',
      'Doctorado en Alemania es pagado (~€2.000-2.500/mes neto)',
    ],
  },
  {
    id: 'architecture',
    name: 'Arquitectura / Construcción',
    icon: '🏗️',
    demand: 'Alta',
    demandColor: 'text-success',
    languages: 'Alemán B2 recomendado',
    salary: '€42.000 — €65.000',
    platforms: ['BauNetz Jobs', 'StepStone', 'Competitionline', 'LinkedIn'],
    tips: [
      'Boom de construcción residencial genera demanda constante',
      'El título de arquitecto requiere reconocimiento por la Architektenkammer del estado federal',
      'AutoCAD, Revit, ArchiCAD son herramientas estándar',
      'Ciudades con más proyectos: Berlín, Múnich, Hamburgo, Frankfurt',
    ],
  },
  {
    id: 'law',
    name: 'Derecho / Legal',
    icon: '⚖️',
    demand: 'Baja',
    demandColor: 'text-critical',
    languages: 'Alemán C2 obligatorio (excepto derecho internacional)',
    salary: '€50.000 — €90.000',
    platforms: ['Legalhead', 'StepStone', 'Azur-Online', 'LinkedIn'],
    tips: [
      'El derecho alemán es muy diferente al latinoamericano — título NO es directamente reconocido',
      'Excepción: derecho internacional, compliance, o corporate law en inglés (Big Law firms)',
      'LLM en Alemania puede abrir puertas sin revalidar',
      'Empresas multinacionales buscan abogados bilingües para LATAM desk',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agricultura / Medio Ambiente',
    icon: '🌱',
    demand: 'Media',
    demandColor: 'text-info',
    languages: 'Alemán B1+ recomendado',
    salary: '€32.000 — €50.000',
    platforms: ['AgrarJobbörse', 'Indeed.de', 'Greenjobs.de', 'LinkedIn'],
    tips: [
      'Trabajo estacional en granjas tiene programas especiales de visa',
      'Ingeniería ambiental y energías renovables tienen buena demanda',
      'Empresas como BASF, Bayer buscan perfiles de agronomía',
      'El sector de energía renovable (eólica, solar) crece rápido',
    ],
  },
  {
    id: 'sales',
    name: 'Ventas / Atención al Cliente',
    icon: '🤝',
    demand: 'Media-Alta',
    demandColor: 'text-warning',
    languages: 'Alemán B2+ (contacto directo con clientes)',
    salary: '€35.000 — €60.000',
    platforms: ['StepStone', 'Indeed.de', 'Salesjob.de', 'LinkedIn'],
    tips: [
      'Vendedores bilingües español-alemán son valorados para mercado LATAM',
      'SaaS sales (tech) paga más y acepta inglés',
      'Customer success/support en inglés es viable en startups internacionales',
      'Comisiones pueden duplicar el salario base en posiciones B2B',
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
        <h1 className="text-3xl font-bold text-klar-blue mb-2">
          Búsqueda de Empleo en Alemania
        </h1>
        <p className="text-klar-gray-text mb-8">
          Plataformas, salarios, y cómo adaptar tu CV. Todo por sector.
        </p>

        {/* Tabs */}
        <div className="flex border-b border-klar-sand/50 mb-8">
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
                <div key={tip.title} className="border border-klar-sand/50 rounded-klar p-4">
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

            <div className="border border-klar-sand/50 rounded-klar overflow-hidden">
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
                    i < SALARY_DATA.length - 1 ? 'border-b border-klar-sand/30' : ''
                  }`}
                >
                  <span className="font-medium text-klar-blue">{city.city}</span>
                  <span><Price amount={city.avgSalary} size="sm" /></span>
                  <span><Price amount={city.costOfLiving} size="sm" /></span>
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

        {/* Cross-references */}
        <div className="mt-10 bg-klar-gray-bg rounded-klar p-6">
          <p className="text-sm font-semibold text-klar-blue mb-3">También te puede servir:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/calculadora" className="flex items-center gap-2 text-sm text-klar-gray-text hover:text-klar-orange transition-colors">
              <span>🧮</span> Calcula cuánto dinero necesitas
            </Link>
            <Link href="/validar-diploma" className="flex items-center gap-2 text-sm text-klar-gray-text hover:text-klar-orange transition-colors">
              <span>📄</span> Verifica si tu título está reconocido
            </Link>
            <Link href="/visa-selector" className="flex items-center gap-2 text-sm text-klar-gray-text hover:text-klar-orange transition-colors">
              <span>🧭</span> Descubre qué visa te corresponde
            </Link>
            <Link href="/roadmap" className="flex items-center gap-2 text-sm text-klar-gray-text hover:text-klar-orange transition-colors">
              <span>🗺️</span> Ve tu hoja de ruta paso a paso
            </Link>
          </div>
        </div>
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
    <div className="border border-klar-sand/50 rounded-klar overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between hover:bg-klar-sand/20 transition-colors"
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
        <div className="px-4 pb-4 border-t border-klar-sand/30 pt-3">
          {/* Platforms */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Plataformas de empleo:</p>
            <div className="flex flex-wrap gap-2">
              {sector.platforms.map((platform) => {
                const url = PLATFORM_URLS[platform]
                return url ? (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-klar-gray-bg px-3 py-1 rounded-full text-xs text-klar-blue hover:bg-klar-orange/10 hover:text-klar-orange transition-colors"
                  >
                    {platform} ↗
                  </a>
                ) : (
                  <span
                    key={platform}
                    className="bg-klar-gray-bg px-3 py-1 rounded-full text-xs text-klar-blue"
                  >
                    {platform}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Tips */}
          <div>
            <p className="text-xs font-semibold text-klar-blue uppercase mb-2">Consejos del sector:</p>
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
