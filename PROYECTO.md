# Landa — Documento Vivo del Proyecto

## Contexto
- **Nombre de la app:** Klar ("claro" en alemán — "Alles klar?" es un saludo cotidiano en Alemania)
- **Dominio:** klar.co (K alemana + .co colombiano = identidad de latino emigrante)
- **Slogan:** "Cada paso, bien hecho."
- **Slogan emocional (secundario):** "Para que el sacrificio de dejar tu hogar valga cada paso."
- **Personalidad:** Confiable, amigable, concreta, empática. No promete resultados mágicos — guía con rigor dentro de las reglas de la embajada y el gobierno alemán. Habla como un amigo informado, no como un político ni un burócrata. Entiende que migrar es un acto de amor por tu familia y por tu futuro — y que ese sacrificio merece ser acompañado con respeto, no explotado con asesorías de 600€ sin garantías.
- **Desarrollador:** Juan David — desarrollador ABAP senior en Amrize BP, planificando mudarse a Alemania
- **Objetivo:** Crear una aplicación comercial (monetizable) que ayude a personas que quieren migrar a Alemania, enfocada en el aspecto financiero/práctico
- **Motivación personal:** Aprender Python, generar ingresos con un producto propio, resolver un problema real que Juan David vive en primera persona
- **Público objetivo:** Personas (especialmente latinos) que no saben cómo manejar las finanzas al migrar a Alemania
- **Estándar:** Producto de alta calidad, no un side project — debe ser profesional y escalable

## Estado Actual
- **Fase:** Desarrollo activo — v0.2.0 completado
- **Última sesión:** 2026-07-05 — Backend + Frontend MVP funcional
- **Tests:** 34 pasando ✅
- **Progreso:** ~35% del MVP
- **Servidor backend:** localhost:8000 (FastAPI + Swagger docs)
- **App frontend:** localhost:3000 (Next.js + Tailwind)

---

## Visión del Producto

**Problema real (vivido por Juan David):**
- La asesoría de migración depende de un asesor por WhatsApp que no responde a tiempo
- No hay una guía completa y detallada de TODO lo que necesitas para cada paso
- Juan David llegó a la embajada sin una foto documento — algo que nadie le dijo
- Esa experiencia genera decepción, estrés físico, y potencialmente perder la cita/visa
- Miles de personas pasan por lo mismo cada año

**Solución:**
Una app que sea una guía paso a paso ULTRA-DETALLADA para migrar a Alemania, donde:
- Cada paso del proceso está documentado con exactitud (qué llevar, cómo llenarlo, qué NO olvidar)
- Checklists completas antes de cada cita/trámite
- Alertas de errores comunes ("¿Ya tienes la foto tamaño pasaporte?")
- El usuario llega SEGURO y TRANQUILO a su cita en la embajada
- No depende de un asesor que no responde

**Dolores reales identificados (experiencia Juan David):**
1. **Confusión sobre el tipo de visa** — pensó que era Job Seeker, luego le dijeron que era Chancenkarte (tarjeta de oportunidades). 6 meses de proceso sin claridad.
2. **Asesorías caras y poco confiables** — pagó 75€ por una asesoría de IA que le cambió el rumbo. El asesor por WhatsApp no responde a tiempo.
3. **Falta de checklist detallada** — llegó a la embajada sin foto documento. Nadie se lo advirtió.
4. **Problemas con la cuenta bloqueada** — en febrero perdió una compra de tiquetes porque no pudo acceder al dinero a tiempo.
5. **Proceso largo y desgastante** — 1 año estudiando alemán + 6 meses de trámites sin sentir certeza de que va bien.
6. **Plataforma de citas de la embajada precaria** — se cae constantemente, citas disponibles a mes y medio de distancia (30 junio → 18 agosto la más cercana).
7. **Cuenta bloqueada con dinero prestado** — Expatrio requiere ~11.000€ bloqueados. Juan David tuvo que pedir prestado. Si la cita se retrasa, ese dinero queda inaccesible mientras pagas intereses.
8. **Timing financiero crítico** — si no calculas bien cuándo bloquear el dinero vs cuándo tienes la cita, puedes perder oportunidades (tiquetes baratos, arriendos) o pagar de más en intereses.
9. **Confusión entre portales/requisitos** — Existen DOS portales con requisitos distintos: (A) el portal de CITAS de la embajada (donde agendan y listan qué llevar EL DÍA de la cita: foto, formulario, pasaporte) y (B) el portal de DOCUMENTACIÓN migratoria (experiencia laboral, cuenta bloqueada, títulos). Juan David se enfocó solo en el B y no revisó los requisitos del A → llegó sin la foto biométrica. La app DEBE diferenciar claramente ambos y alertar sobre los dos.
10. **Carga emocional de dejar la familia** — Migrar no es solo trámites. Es dejar a tus padres, hermanos, amigos. Los latinos migramos por amor — para darle un mejor futuro a nuestra familia. Landa debe reconocer ese sacrificio y acompañar emocionalmente, no solo operativamente.
11. **Asesorías costosas sin garantías** — Asesores que cobran 600€ por un brochure y promesas. No hay garantía de que funcione, no hay confianza real. El usuario no sabe si le están robando. Landa debe ser la alternativa accesible y TRANSPARENTE — donde ves exactamente qué recibes por tu dinero, con información verificable de fuentes oficiales.

**Diferenciador:** No es un blog con tips genéricos. Es un sistema que te lleva de la mano, paso a paso, sin dejar nada al azar. Resuelve la incertidumbre — el usuario sabe exactamente en qué paso está, qué necesita, y qué viene después.

---

## Features Core (MVP)

**1. Selector de visa inteligente** — preguntas simples (profesión, experiencia, idioma, situación) → te dice exactamente qué visa te aplica y por qué.

**2. Roadmap personalizado** — una vez elegida la visa, muestra TODOS los pasos en orden, con fechas estimadas y dependencias ("no bloquees dinero hasta tener cita confirmada").

**3. Checklists por paso** — cada trámite con lista detallada de qué necesitas. Alertas tipo: "⚠️ No olvides foto biométrica 3.5x4.5cm fondo blanco". **Diferencia explícita entre requisitos del portal de citas (día de la cita) vs documentación migratoria (expediente).** El usuario ve claramente que son DOS listas y necesita AMBAS completas.

**3b. Validador de documentos** — Cada documento tiene: (1) Ejemplo visual de cómo debe verse el documento correcto vs incorrectos, (2) Checklist de criterios específicos ("¿tiene apostilla?", "¿el nombre coincide con pasaporte?", "¿traducción jurada con sello?"), (3) Comparador "lo que pide la embajada vs lo que tú tienes", (4) En v2.0: IA que valida automáticamente al subir el archivo. El usuario no solo marca "lo tengo" sino que VERIFICA que lo que tiene es realmente lo correcto.

**4. Gestión financiera del proceso** — cuánto dinero necesitas en cada etapa (blocked account, seguro, vuelos, primeros meses), cuándo lo necesitas, y cómo no quedarte sin liquidez.

**5. Timeline con alertas** — "te quedan 15 días para tu cita, ¿ya tienes estos 8 documentos?"

**6. FAQ inteligente y amigable** — No un PDF aburrido. Un sistema conversacional donde preguntas como le preguntarías a un amigo que ya pasó por esto: "¿Cuándo debería abrir la cuenta bloqueada?", "¿Qué pasa si mi cita se retrasa y ya tengo el dinero bloqueado?", "¿La plataforma de citas se cae mucho, hay trucos?"

**7. Alertas de timing financiero** — Consejos como: "No bloquees el dinero en Expatrio hasta que tengas cita confirmada" o "Si tu cita es en agosto, no compres tiquetes hasta tener la visa aprobada". Previene pérdidas reales de dinero.

**8. Infografías y gráficas comparativas** — Tortas/charts que muestran: costo de vida por ciudad, salarios por profesión, comparación de visas (requisitos vs beneficios), timeline promedio por tipo de visa. Visual, fácil de entender de un vistazo.

**9. Sección de informes para búsqueda de empleo** — Recursos para encontrar trabajo en Alemania: plataformas de empleo por sector, cómo adaptar el CV al formato alemán, salarios promedio por profesión y ciudad, empresas que patrocinan visa, sectores con más demanda.

**10. Tono y personalidad de la app** — NO lenguaje burocrático. La app habla como un amigo que ya pasó por todo esto. Transmite confianza porque muestra que SABE las reglas migratorias — pero las explica de forma ordenada, visual y humana. Tips prácticos en cada sección.

**11. Acompañamiento emocional** — Sección dedicada al lado humano de migrar. Mensajes de ánimo contextuales ("Sabemos que dejaste mucho atrás. Cada paso que completas te acerca a darle un mejor futuro a los tuyos"). No es coaching barato — es reconocer que esto es difícil y que no estás solo. Testimonios de personas que lo lograron. Recordatorios de POR QUÉ estás haciendo esto cuando el proceso se pone pesado.

**12. Transparencia total en precio vs valor** — A diferencia de asesores que cobran 600€ por un brochure sin garantías, Landa muestra EXACTAMENTE qué recibes en cada plan. Sin sorpresas, sin "contáctanos para el precio". El usuario ve el valor antes de pagar. Toda la info está respaldada por fuentes oficiales verificables (links incluidos). Confianza = transparencia.

---

## Decisiones Técnicas

**Plataformas de distribución:**
- Google Play Store (Android)
- Apple App Store (iPhone/iPad)
- Web app (navegador — PC, Mac, tablet, cualquier dispositivo)
- PWA (Progressive Web App — instalable desde el navegador sin tienda)

**Un solo código base para todas las plataformas** — React Native + Expo genera Android, iOS y Web desde el mismo proyecto.

**Stack:**
- Backend: Python + FastAPI
- Frontend/App: React Native + Expo (genera Android + iOS + Web)
- Base de datos: PostgreSQL
- Autenticación: Auth0 o Supabase Auth
- Pagos: Stripe (web) + In-App Purchases (Apple/Google para app nativa)
- Hosting: Vercel o Expo (frontend/web) + Railway/Render (backend)
- Panel Admin: React simple (solo para ti como CEO)

**Arquitectura:** Multi-país desde el diseño (modelos de datos genéricos), pero contenido MVP solo Alemania.

**Ambientes (landscape):**
- **SB2** (Sandbox) — desarrollo libre, datos fake, se puede romper
- **QAS** (Quality) — pruebas con copia anonimizada de datos reales de PRD
- **PRD** (Producción) — sistema vivo, usuarios reales, dinero real. No se toca sin pasar por QAS.

Flujo: SB2 → QAS → PRD (con aprobación del CEO en cada paso).

---

## Modelo de Negocio

| Plan | Precio | Qué incluye |
|------|--------|-------------|
| **Gratis** | 0€ | Selector de visa, roadmap básico, info general, FAQ básica |
| **Explorer** | 14.99€/mes | Checklists completas, alertas, timeline personalizado |
| **Premium** | 29.99€ pago único por país | Todo Explorer + gestión financiera + guía de documentos con ejemplos reales |

**Estrategia:** Lanzar gratis primero → validar con 20-50 usuarios reales → monetizar cuando esté probado.

---

## Decisiones Pendientes
- [ ] Arquitectura detallada (diagrama de componentes)
- [ ] Diseño de base de datos (modelos)
- [ ] Definir MVP exacto (qué features van en v1.0)
- [ ] Tipos de visa a cubrir en MVP (Chancenkarte, trabajo, freelance, estudiante)
- [ ] Fuentes de información confiables para el contenido
- [ ] Diseño UI/UX (wireframes)

---

## Historial de Sesiones

### Sesión 1 (2026-07-04 ~20:00 - 2026-07-05 ~02:00)
- Se creó la carpeta del proyecto
- Se estableció el contexto: app de guía migratoria para expats rumbo a Alemania
- Se decidió usar Python como lenguaje principal (aprendizaje + producto)
- Se creó este documento para persistir decisiones entre sesiones
- Se definieron los 12 dolores reales del usuario (basados en experiencia de Juan David)
- Se definieron 12 features core del MVP
- Se eligió nombre: primero "Landa", luego cambiado a **Klar**
- Slogan: "Cada paso, bien hecho."
- Dominio: klar.co
- Se definió stack técnico: Python/FastAPI + React Native/Expo + PostgreSQL
- Se diseñó arquitectura de capas (routers → services → data)
- Se definieron 3 ambientes: SB2/QAS/PRD
- Se definió versionamiento: Git Flow + SemVer
- Se definieron estándares de calidad: lint, tipos, tests 80%+, pipeline CI/CD
- Se diseñó portal de monitoreo de integraciones (estilo PI/PO)
- Se definió sistema de datos dinámicos (auto-actualización con aprobación CEO)
- Se definió rol del administrador (~10-20 min/semana)
- Se diseñó multi-tenancy para B2B (personalización por cliente)
- Se definieron protecciones legales (GDPR, disclaimer)
- Se creó estrategia de adquisición de usuarios (3 fases)
- Se definieron 8 idiomas (ES, EN, PT, FR, DE, AR, TR, HI) + roadmap a 17
- Se investigó competencia (espacio abierto, nadie hace lo que Klar propone)
- Se definió identidad visual (azul profundo + naranja cálido, Inter font)
- Se investigaron patrones emocionales por comunidad de migrantes
- Se definió almacenamiento de documentos (legal + técnico)
- Se definió estrategia de backup (3-2-1, RPO 6h, RTO 1h)
- Se creó estructura del backend y primer código
- Se implementó Visa Selector engine con sistema de puntos Chancenkarte
- Se implementó Roadmap de 12 pasos completo
- Se implementó Checklists con Lista A/Lista B (separación de portales)
- Se implementó Plan Financiero (€13.5k-16k desglosado)
- Se implementó FAQ con búsqueda (10 preguntas iniciales)
- **34 tests unitarios pasando ✅**
- Progreso al cierre de sesión: ~20% del MVP
