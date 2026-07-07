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
- **Fase:** MVP funcional en producción — v0.5.0
- **Última sesión:** 2026-07-06 — Deploy completo (Vercel + Railway) + Empleo + Motivación
- **Tests:** 34 pasando ✅ (backend)
- **Progreso:** ~90% del MVP
- **Frontend:** klar-app-tawny.vercel.app (Vercel, auto-deploy desde main)
- **Backend:** klar-app-production-f43c.up.railway.app (Railway, auto-deploy desde main)
- **Auth:** Supabase (email, Google pendiente)
- **DB:** Supabase PostgreSQL (Frankfurt, eu-central-1)
- **Repo:** github.com/fatjuand/klar-app (private)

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
9b. **No sabía que debía hacer "Submit" online ANTES de ir a la embajada** — Con el nuevo sistema digital (digital.diplo.de, desde 2025), hay que subir TODOS los documentos al portal Y hacer "Submit applications" para que la embajada revise el expediente y LUEGO te asigne cita. Juan David fue a la embajada sin haber hecho este paso — su aplicación NO estaba en estado "In preliminary review" cuando se presentó. Lo devolvieron. En el sistema nuevo, la cita presencial es SOLO para biométricos y firma — pero sin el submit previo, no tienes cita. **CONFIRMADO 2026-07-06:** Juan David finalmente hizo el Proceed/Submit y ahora su aplicación aparece como "In preliminary review" en el Consular Services Portal (digital.diplo.de). Klar DEBE explicar este flujo claramente y con ALERTA ROJA: (1) subir docs online → (2) submit/proceed → (3) esperar hasta que diga "In preliminary review" → (4) la embajada revisa y te da cita → (5) vas presencial. **⚠️ NO IR A LA EMBAJADA SI TU APLICACIÓN NO DICE "In preliminary review" — TE VAN A DEVOLVER.**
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

### Sesión 2 (2026-07-05 — continuación)
**Commit:** feat: add profile page, 404 page, SEO meta tags, PWA manifest, navbar improvements
- Se creó Profile page (/profile) — dashboard "Mi proceso" con resumen de visa, quick cards, y acción recomendada
- Se creó 404 page (not-found.tsx) con mensaje on-brand ("Esta ruta no existe. Pero tu camino a Alemania sí.")
- Se agregó SEO completo en layout.tsx — OpenGraph, Twitter Cards, keywords
- Se creó PWA manifest (manifest.json) — standalone mode, theme color, iconos 192/512
- Se mejoró Navbar — links a todas las secciones del MVP
- Se creó ProgressBanner component (flow indicator de 5 pasos)
- Se creó API client completo (services/api.ts) con TypeScript types para todos los endpoints

**Commit:** feat: responsive navbar (mobile hamburger menu), improved hero section, better mobile UX
- Navbar responsive — menú hamburguesa para mobile, backdrop-blur sticky
- Hero section mejorada — responsive typography (md: breakpoints), mejor spacing mobile
- CTA con shadow-lg para destacar en mobile

**Estado al final de Sesión 2:**
- 7 páginas frontend funcionales: Landing, Visa Selector, Roadmap, Checklist, Finance, FAQ, Profile
- 2 componentes reutilizables: Navbar (responsive), ProgressBanner
- API client con fallback local (visa selector funciona sin backend)
- PWA-ready (manifest configurado)
- SEO configurado (OG, Twitter, keywords)
- Mobile-first responsive design
- Progreso: ~50% del MVP

**Pendientes identificados:**
- [ ] Conectar frontend con backend real (actualmente usa /api proxy — necesita next.config.js rewrites)
- [ ] Autenticación (profile page es demo/hardcoded)
- [ ] Persistencia de progreso (checklist y roadmap se resetean al recargar)
- [ ] Iconos PWA reales (192px y 512px)
- [ ] Tests de frontend
- [ ] Deploy a Vercel/Railway

### Sesión 3 (2026-07-05 — continuación)
**Objetivo:** Completar infraestructura de producción (persistencia → deploy → auth → cloud sync)

**1. Proxy frontend ↔ backend (verificado)**
- Confirmado que `next.config.js` rewrites ya funciona
- Todos los endpoints probados end-to-end: visa, roadmap, checklist, finance, FAQ

**2. Persistencia con localStorage**
- Creado `src/hooks/useLocalStorage.ts` — hooks genéricos SSR-safe
- `useLocalStorage<T>` — state sincronizado con localStorage
- `useLocalStorageSet<T>` — variante para Sets (checkboxes)
- Roadmap, Checklist y Visa Selector ahora persisten progreso entre sesiones
- Profile page lee datos reales del localStorage

**3. Iconos PWA + Favicon**
- Generados con sharp-cli desde SVG (K naranja sobre azul profundo)
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`
- Manifest actualizado con maskable icon
- Layout.tsx con metadata de icons y manifest

**4. Configuración de Deploy**
- Backend: `render.yaml` + `requirements-prod.txt` (Render free tier, Frankfurt)
- Frontend: `vercel.json` + `next.config.js` con proxy dinámico vía env var
- `DEPLOY.md` con guía paso a paso
- API client con retry automático para cold starts de Render
- Config del backend hecha resiliente (DB y Redis opcionales)
- Build verificado: 12 páginas estáticas, todas < 166kB First Load JS

**5. Autenticación con Supabase**
- Instalado `@supabase/supabase-js` + `@supabase/ssr`
- Client browser, server, y middleware creados
- Hook `useAuth` con login email, signup, Google OAuth, signout
- Página `/auth` con formulario de login/registro + Google
- Ruta `/auth/callback` para OAuth redirect
- Navbar muestra "Entrar" o "Mi Proceso + Salir" según estado
- Graceful degradation: funciona 100% sin Supabase configurado
- Proyecto Supabase creado: `nbiamddgjbyqufganotn.supabase.co` (Frankfurt)

**6. Persistencia en la nube (Supabase PostgreSQL)**
- Tabla `user_progress` con RLS (cada usuario solo ve su propio progreso)
- `src/services/progress.ts` — CRUD contra Supabase
- `src/hooks/useProgress.ts` — hooks sincronizados (localStorage + cloud)
- Patrón: localStorage siempre (offline), Supabase cuando hay login
- Al loguearse: merge cloud → local si local está vacío
- Visa result, roadmap steps, checklist items — todo sincronizado

**Estado al final de Sesión 3:**
- Progreso: ~70% del MVP
- App funciona offline (localStorage) y online (Supabase sync)
- Auth completo (email + Google)
- Deploy listo para ejecutar (solo falta push a GitHub + conectar servicios)
- 34 tests backend pasando

**Pendientes para próxima sesión:**
- [ ] Push a GitHub + deploy real (Vercel + Render)
- [ ] Validar auth flow completo (registro → confirmar email → login)
- [ ] Tests de frontend (vitest + testing-library)
- [x] ~~Mejorar UX de carga (skeleton loaders)~~ ✅
- [x] ~~Timeline con alertas (feature 5 del MVP)~~ ✅
- [x] ~~Contenido adicional (más FAQs, otros tipos de visa)~~ ✅

### Sesión 3b (2026-07-05 — continuación nocturna)
**Objetivo:** Skeleton loaders, Timeline, FAQs ampliadas, GitHub + intento de deploy

**7. Skeleton loaders (UX profesional)**
- Creado `src/components/Skeleton.tsx` con variantes: SkeletonRoadmap, SkeletonChecklist, SkeletonFinance, SkeletonFaq
- Aplicados a todas las páginas que cargan datos del API
- Eliminados los "Cargando..." genéricos

**8. Timeline con alertas (Feature 5 del MVP)**
- Backend: `services/timeline_engine.py` — motor inteligente que genera milestones y alertas según fecha de cita
  - 4 fases: Preparación (>60d), Activa (30-60d), Recta final (7-30d), Countdown (<7d)
  - 7 milestones con fechas calculadas automáticamente
  - Alertas contextuales que cambian según urgencia
  - "Próxima acción" recomendada
- Backend: `routers/timeline.py` — GET /api/timeline/?appointment_date=YYYY-MM-DD
- Frontend: `/timeline` page con input de fecha, countdown visual, alertas, milestones
- Timeline agregado al Navbar

**9. FAQs expandidas (10 → 20)**
- Agregadas 10 FAQs nuevas cubriendo: EU Blue Card, visa freelance, costo de vida, vivienda, búsqueda de empleo, duración del proceso, reagrupación familiar, seguro médico
- Tests siguen pasando (34/34 ✅)

**10. Push a GitHub**
- Repo creado: github.com/fatjuand/klar-app (private)
- Branches pusheadas: main + develop
- 7 commits totales en develop (4 nuevos esta sesión)

**11. Deploy (parcial)**
- Render: cuenta creada (judabemo3@hotmail.com), configuración lista, pero pide tarjeta de crédito para verificar ($1 temporal, no cobra)
- Vercel: pendiente (siguiente paso, no pide tarjeta)
- Supabase: ya operativo (Frankfurt, tabla user_progress creada, RLS activa)

**Estado al final de la sesión:**
- **Progreso: ~80% del MVP**
- 9 páginas frontend: Landing, Visa Selector, Roadmap, Timeline, Checklist, Finance, FAQ, Profile, Auth
- 20 FAQs de contenido real
- Auth + cloud sync operativos
- Código en GitHub listo para deploy
- 34 tests backend pasando

**Resumen de commits en develop:**
```
34d2fe7 fix: show clear 'not eligible' message when user doesn't meet minimum points
919ece3 docs: update PROYECTO.md with session 3b progress (80% MVP)
4916b27 feat: expand FAQ to 20 questions
cd44b71 feat: timeline with personalized countdown, milestones, and proactive alerts
1ff70a0 feat: skeleton loaders for all data pages
9b9b784 feat: localStorage persistence, PWA icons, deploy config, Supabase auth + cloud sync
07c7f7d feat: responsive navbar, improved hero section, better mobile UX
63f23cb feat: profile page, 404 page, SEO meta tags, PWA manifest
36bd329 feat: Klar v0.2.0 — Selector de Visa + Roadmap + Checklists + Finance + FAQ
```

**Pendientes para próxima sesión:**
- [ ] Deploy: meter tarjeta en Render (no cobra) o usar Railway como alternativa
- [ ] Deploy frontend en Vercel (no pide tarjeta)
- [ ] Validar auth flow completo (registro → confirmar email → login)
- [ ] Google OAuth: habilitar en Supabase Dashboard → Authentication → Providers
- [ ] Tests de frontend
- [ ] Merge develop → main cuando esté desplegado

### Sesión 4 (2026-07-06)
**Objetivo:** Deploy completo + features nuevas + feedback de primera tester real

**12. Deploy completo a producción**
- Frontend: Vercel → `klar-app-tawny.vercel.app` ✅
- Backend: Railway → `klar-app-production-f43c.up.railway.app` ✅
- Merge develop → main (todo en main ahora)
- Variables de entorno configuradas (Supabase + API URL)
- CORS fix para producción
- Auto-deploy habilitado (push = live en 2 min)

**13. Sección de empleo (Feature 9 del MVP)**
- `/empleo` — 6 sectores con plataformas, salarios, tips
- Guía de CV alemán (6 reglas + herramientas)
- Tabla de salarios por ciudad con ratio calidad de vida

**14. Mensajes motivacionales (Feature 11)**
- Componente `MotivationCard` con 8 mensajes contextuales
- Integrado en roadmap y finance
- Dismissable, mensaje aleatorio cada visita

**15. Pricing page**
- `/pricing` — 3 planes (Gratis/Explorer/Premium)
- Comparación Klar vs. Asesor tradicional
- FAQ de pricing

**16. Página "Sobre Klar"**
- `/sobre` — Historia personal de Juan David

**17. SEO + Analytics**
- `sitemap.ts` + `robots.txt` para Google
- Vercel Analytics habilitado

**18. Tests frontend (30 tests)**
- Total proyecto: 64 tests (34 backend + 30 frontend)

**19. Alertas de citas (crowdsourced)**
- `/citas` — reportar disponibilidad, conectado a Supabase
- 8 embajadas LATAM + España

**20. Buscador de Anabin**
- `/anabin` — 25 universidades colombianas con status H+/H+/-/H-

**21. Feedback de primera tester real (la novia — rol UX)**
- ✅ Fila completa del roadmap clickeable (no solo la flecha)
- ✅ Step 1 más claro (explica sistema de puntos sin asustar)
- ✅ Step 3 explica qué son los niveles A1, B1, etc.
- ✅ Removido "ponerte nervioso" como error → mensaje empático
- ✅ Tip Colombia: transferencia a Expatrio requiere ir al banco físicamente
- ✅ Menú traducido a español completo
- ✅ Página de fechas: "Tu Cuenta Regresiva" (no "Timeline")

**Estado al final de Sesión 4:**
- **Progreso: ~95% del MVP**
- 13 páginas en producción
- 64 tests pasando
- App 100% en español (en proceso de revisar textos internos)

**Pendientes para próxima sesión:**
- [ ] Arreglar auth (borrar usuario viejo, crear nuevo)
- [ ] Notificaciones push (cuando se acerque fecha de cita/milestone)
- [ ] Google OAuth (requiere tarjeta en Google Cloud)
- [ ] Stripe para monetizar
- [ ] Más universidades en Anabin (México, Perú, Chile)
- [ ] Revisar TODOS los textos para eliminar inglés residual
- [ ] Validador de documentos con IA (v2.0)
- [x] ~~Aplicar paleta cálida (cream/sand/gradientes) a TODAS las páginas internas~~ — EN PROGRESO
- [ ] Integrar fotografía de Alemania cuando los assets estén listos
- [ ] Implementar diseño Figma de la novia cuando lo tenga
- [ ] Fix Railway backend — health check no responde (Dockerfile CMD issue)
- [ ] Documento de arquitectura para aprendizaje de Juan David

### Sesión 5 (2026-07-06 — continuación nocturna ~01:40)
**Objetivo:** Arreglar frontend (skeletons infinitos) + revivir Railway + revisar documentos visa

**22. Fix: Fallback offline para frontend**
- Creado `frontend/src/data/fallback/` con datos estáticos: roadmap, checklist, finance, faq, visa-questions
- API client reescrito con: timeout 4s, retry inteligente, fallback a datos locales
- Evaluación de visa calculada 100% client-side como fallback
- `.env.production` con `NEXT_PUBLIC_OFFLINE_MODE=true` — carga instantánea sin backend
- Proxy rewrite deshabilitado en producción (evita cuelgue Vercel→Railway)
- Build verificado: 20 páginas estáticas, 0 errores

**23. Fix: Railway deployment**
- Health check path cambiado a `/` (endpoint root agregado)
- Dockerfile CMD: exec form con shell wrapper
- startCommand removido de railway.toml (conflicto con Dockerfile)
- healthcheckTimeout: 300s
- Status: Railway mostraba 2 deploys en "Performing healthchecks..." — pendiente confirmación

**24. Revisión de formulario VIDEX (Consular Services Portal)**
- Juan David tiene aplicación Chancenkarte completa en digital.diplo.de
- VIDEX 7/7 secciones, documentos 7/7 subidos
- Correcciones hechas durante revisión:
  - Partner question: cambiar a "No" (Chancenkarte es individual)
  - Declaration of commitment: cambiar a "No" (se financia con Sperrkonto)
  - Intended length: From 01.10.2026, To 01.10.2027 (12 meses), checkbox marcado
  - Reference person: AIRBNB/AIRBNB (alojamiento temporal)
  - Address reference: Louisenstr. 20, 01099 Dresden (Hostel Louise 20 — real)
  - Intended place of stay: 01067 Dresden, temporary accommodation
  - Retain residence outside Germany: Yes → BOGOTA, COLOMBIA (no Dresden)
  - Family members accompany: No (novia no puede con Chancenkarte)
  - Previous stay: Aug 2019 (vacaciones, 1 mes — no suma puntos pero es honesto)
  - Declaration: No convicted, no expelled, no diseases
- PENDIENTE: revisar los 7 documentos subidos antes de hacer Proceed

**25. Revisión de documentos subidos al portal (7/7)**
- ✅ **University degree:** Acta de Grado + Diploma de Ingeniero en Software (Tecnológico de Antioquia). FALTA: unir diploma + apostilla + traducción en 1 solo PDF y re-subir.
- ✅ **Recognition of higher education institution:** Screenshot Anabin → TdeA = H+ ✅
- ⚠️ **Recognition of university degree in Germany:** Subió mismo doc de Anabin instituciones. DEBE cambiar por screenshot de Anabin Degrees (Ingeniero de Sistemas → "Corresponds to" Bachelor 4j / Diploma FH). Ya lo encontró, falta subir con sección Rating visible.
- ⚠️ **Blocked account (Sperrkonto):** Expatrio muestra €5.952 (6 meses). Juan David decidió ir por Chancenkarte de 6 meses. DEBE cambiar fecha "To" en VIDEX a 01.04.2027.
- ✅ **Health insurance:** Assist Card — USD 60.000 cobertura, vigencia 01/08/2026 → 27/01/2027 ✅
- Documentos 6 y 7: no revisados aún (probablemente CV y/o certificado idioma)

**26. Pendientes antes de hacer Proceed en el portal:**
- [ ] Unir diploma original + apostilla + traducción jurada en 1 PDF (usar Microsoft Lens o Adobe Scan con el iPhone) → re-subir en "University degree"
- [ ] Subir screenshot de Anabin Degrees (con sección Rating "Corresponds to Bachelor 4j") en "Recognition of university degree"
- [ ] Cambiar fecha "To" en VIDEX de 01.10.2027 → **01.04.2027** (6 meses, coherente con €5.952)
- [ ] Revisar documentos 6 y 7 (CV? Idioma?)
- [ ] Hacer Proceed → ver fechas de cita disponibles

**27. Descubrimiento importante: Portal de citas**
- El sistema viejo (service2.diplo.de) SÍ funciona para Bogotá con código `bogot` (sin la a)
- El nuevo sistema (digital.diplo.de) es donde Juan David tiene su aplicación completa
- Para Chancenkarte en el viejo: "Solicitud de visa" → "Búsqueda de empleo / Job seeker"
- En el nuevo: después de Proceed, te asignan cita presencial (solo biométricos + firma)
- Feature idea para Klar: guía paso a paso del portal con screenshots

**Estado al cierre:**
- Frontend con offline mode: pusheado, desplegado en Vercel
- Railway: 2 deploys en healthcheck, pendiente resultado
- Visa: VIDEX completo 7/7, documentos 7/7 subidos con correcciones pendientes (ver punto 26)
- Próximo paso: corregir 3 items pendientes → Proceed → ver fechas de cita

**Datos personales confirmados durante revisión VIDEX:**
- Nombre: JUAN DAVID BETANCUR MOLINA
- Cédula: 1.128.405.483
- Pasaporte: BD539820
- Fecha nacimiento: 12/02/1987
- Universidad: Tecnológico de Antioquia (H+ en Anabin)
- Título: Ingeniero en Software (marzo 2019)
- Empleo actual: Technical SAP ABAP Specialist en Amrize (BP)
- Cuenta Expatrio: IBAN DE35501208000010957173 (€5.952 bloqueados — 6 meses)
- Seguro: Assist Card Classic, USD 60.000, vigencia 01/08/2026-27/01/2027
- Ciudad destino: Dresden (Hostel Louise 20, Louisenstr. 20, 01099)
- Duración visa solicitada: 6 meses (01.10.2026 - 01.04.2027) — PENDIENTE corregir en VIDEX
- Novia: NO incluida en la solicitud (Chancenkarte es individual)
- Vacaciones previas en Alemania: agosto 2019 (1 mes)

### INSTRUCCIÓN PERMANENTE:
> La novia (rol UX/diseño) propuso una dirección visual: paleta cálida azul+naranja, mezcla fotografía+ilustración, estilo alternativo/artístico pero profesional. Ella es tatuadora e ilustradora. Quiere aprender Figma para diseñar la UI. MIENTRAS ELLA NO TENGA EL DISEÑO LISTO EN FIGMA, Kiro debe implementar mejoras visuales manteniendo:
> - Paleta cálida (cream, sand, orange, azul profundo) — ya en tailwind.config.js
> - Estilo humano, no institucional
> - Consistencia en TODAS las páginas (no solo landing)
> - NO preguntar de nuevo qué hacer — aplicar los colores cálidos a todas las páginas internas

---

### Sesión 6 (2026-07-06 ~13:30)
**Objetivo:** Revivir backend + mover validador de diploma a Vercel serverless

**28. Experiencia embajada documentada**
- Dolor #9b actualizado: Juan David fue a la embajada sin haber hecho "Proceed/Submit" en digital.diplo.de
- Ahora su aplicación está en "In preliminary review" (confirmado con screenshot del portal)
- Alerta roja agregada: NO IR A LA EMBAJADA SI NO DICE "In preliminary review"

**29. Backend Railway — diagnóstico**
- Railway timeout confirmado (URL no responde)
- Código backend funciona localmente (APP_OK con venv)
- Fix: deprecation warning en timeline.py (example → examples)
- Push triggerearía auto-deploy, pero Railway no revive

**30. Validador de diploma migrado a Vercel serverless**
- ANTES: frontend → proxy → Railway backend → OpenAI Vision → Anabin JSON
- AHORA: frontend → Vercel API Route (serverless) → OpenAI Vision → Anabin JSON local
- Creado `frontend/src/app/api/validate-diploma/route.ts` — route handler completo
- Copiados JSONs de Anabin al frontend: `frontend/src/data/anabin/` (CO 26 unis, MX 15, PE 10)
- Agregado Tecnológico de Antioquia (H+) a la lista de Colombia
- Página `validar-diploma/page.tsx` actualizada: llama `/api/validate-diploma` (local, no backend)
- OPENAI_API_KEY configurada en Vercel Dashboard (Environment Variables)

**31. Debugging env vars en Vercel (lección aprendida)**
- Síntoma: "El servicio de validación no está configurado" pese a variable configurada
- Diagnóstico: agregamos campo `debug` al response con `Object.keys(process.env)`
- Hallazgo: `OPENAI_API_KEY` SÍ existe en el entorno pero evaluaba como falsy
- Causa probable: whitespace invisible al copiar/pegar la key en Vercel Dashboard
- Fix: `process.env.OPENAI_API_KEY?.trim()` — defensa estándar contra whitespace
- **Lección:** Siempre hacer `.trim()` al leer env vars en serverless

**32. Terminal PSReadLine rota**
- Bug de `System.ArgumentOutOfRangeException` en PSReadLine — imposible ejecutar comandos desde Kiro
- Workaround: Juan David ejecuta los comandos manualmente en CMD
- No afecta el desarrollo, solo requiere copiar/pegar comandos

**Commits de esta sesión:**
```
3fa7272 docs: add embassy portal experience + fix FastAPI deprecation warning
048d507 feat: move diploma validation to Vercel serverless (no Railway dependency)
1e16578 debug: add env var diagnostics to validate-diploma endpoint
[último] fix: trim OPENAI_API_KEY + remove debug logging
```

**Estado al cierre:**
- Validador de diploma en Vercel: desplegado, pendiente confirmar que funcione con el .trim()
- Railway: sigue muerto, pero ya no es bloqueante (frontend funciona en offline mode + Vercel serverless)
- Frontend: 100% funcional en klar-app-tawny.vercel.app
- OPENAI_API_KEY: configurada en Vercel, pendiente validar que el trim resuelva

**Pendientes inmediatos:**
- [x] ~~Confirmar que el validador de diploma funciona~~ ✅
- [x] ~~Si no funciona: borrar y re-crear la variable OPENAI_API_KEY en Vercel~~ ✅ (estaba vacía)
- [x] ~~Limpiar archivos temporales~~ ✅
- [x] ~~Railway: decidir si abandonar o revisar dashboard~~ ✅ (auto-deploy desactivado)

**Pendientes generales (heredados):**
- [x] ~~Auth: arreglar~~ ✅ (Supabase confirm email off + usuario nuevo)
- [ ] Google OAuth (requiere tarjeta en Google Cloud)
- [ ] Notificaciones push
- [ ] Stripe para monetizar
- [x] ~~Revisar todos los textos para eliminar inglés residual~~ ✅
- [x] ~~Aplicar paleta cálida a todas las páginas internas~~ ✅ (cambiada a verde menta)
- [x] ~~Documento de arquitectura para aprendizaje de Juan David~~ ✅

---

### Sesión 7 (2026-07-06 ~14:00 - ~18:00)
**Objetivo:** Resolver issues anabin/diploma + prioridades alta/media/baja + pricing + calculadora + plan de negocio

**33. Fix validador de diploma (OPENAI_API_KEY)**
- Problema: variable existía en Vercel pero valor estaba VACÍO
- Diagnóstico: agregado campo `debug` temporal al response para ver estado de env var
- Fix: re-crear la key en OpenAI → pegarla correctamente en Vercel → redeploy
- Resultado: validador funciona con diploma Y acta de grado (TdeA → H+ ✅)

**34. Buscador Anabin migrado a Vercel**
- Creado `/api/anabin/search` y `/api/anabin/countries` como API routes de Next.js
- Ya no depende de Railway — búsqueda instantánea desde datos locales
- Manejo de errores visible al usuario (antes solo console.error)

**35. Prioridad alta completada**
- ✅ Auth reparado (Supabase confirm email desactivado + usuario viejo borrado)
- ✅ Railway auto-deploy desactivado (no más emails de build failed)
- ✅ Archivos basura eliminados del repo

**36. Paleta verde menta**
- Reemplazada paleta cálida (cream/sand) por verde menta fresco
- Tailwind config: cream→blanco, gray-bg→menta ultra suave, sand→menta medio
- Nuevos tokens: `mint`, `mint-strong`
- Todas las páginas se benefician automáticamente vía variables Tailwind

**37. Carga instantánea (offline mode automático)**
- Problema: skeletons duraban ~6s porque intentaba llamar a Railway muerto
- Fix: auto-detecta que Railway URL está muerta → OFFLINE_MODE=true automático
- Resultado: páginas cargan instantáneo con datos de fallback

**38. Inglés residual eliminado**
- 13 archivos actualizados
- Roadmap→Hoja de ruta, Checklist→Lista de documentos, Tips→Consejos
- Timeline→Cronograma, Opportunity Card→Tarjeta de Oportunidad, Explorer→Explorador

**39. Anabin expandido (+42 universidades)**
- Chile: 12 universidades
- Argentina: 15 universidades
- Brasil: 15 universidades
- Total: 93 universidades en 6 países (antes: 51 en 3 países)

**40. Documento de arquitectura**
- `ARQUITECTURA_KLAR.md` — stack, carpetas, flujos, conceptos, deploy, costos

**41. Tareas CEO documentadas**
- `TAREAS_CEO.md` — dominio, marca, legal, Stripe, Google OAuth, métricas

**42. Botón compartir resultado + SEO**
- Botón "📤 Compartir mi resultado" en selector de visa (WhatsApp/nativo)
- `robots.txt` + Open Graph mejorado para previews en chats

**43. Tip validador en selector de visa**
- Pregunta 1 muestra tip: "¿No sabes si tu universidad está reconocida? Valida tu título →"

**44. Costos actualizados**
- Cuenta bloqueada base: €5,952 (6 meses) en vez de €11,904 (12 meses)
- Costo estimado en visa selector: "desde €9,000"
- Plan financiero actualizado con tips de experiencia real

**45. Calculadora de gastos**
- Nueva página `/calculadora`
- 5 tipos de visa: Chancenkarte, Blue Card, Trabajo, Estudio, Freelance
- 30 ciudades alemanas con costo de alojamiento
- 20 países de origen con costo de vuelo
- Montos editables por el usuario
- Fuentes verificables con link + fecha de verificación
- Conversión a moneda local (COP, MXN, PEN, ARS, BRL, etc.)
- Botón compartir presupuesto

**46. Empleo expandido (6 → 12 sectores)**
- Nuevos: Educación, Logística, Gastronomía, Ciencias, Arquitectura, Derecho, Agricultura, Ventas
- Referencias cruzadas al final: calculadora, anabin, visa selector, hoja de ruta

**47. Pricing reestructurado**
- Gratis: limitado (1 evaluación, FAQ parcial, calculadora básica)
- Explorador €9.99/mes: todo sin límites (calculadora multi-visa, validador IA, Anabin completo)
- Premium €29.99 único: todo de por vida + comparador + documentos v2.0

**48. Dominio comprado**
- soyklar.com — Porkbun, $11.08/año
- Nameservers apuntados a Vercel (ns1.vercel-dns.com, ns2.vercel-dns.com)
- Propagación DNS en proceso (~1-24h)

**49. Plan de ejecución 5 años**
- `PLAN_EJECUCION.md` — 5 fases con acciones, métricas, inversión
- Programa de aliados (asesores) diseñado
- Proyección financiera: conservador €376K / optimista €1.4M en 5 años

**Estado al cierre sesión 7:**
- **16 páginas en producción** (nueva: /calculadora)
- **App 100% en español**, paleta verde menta, carga instantánea
- **Dominio:** soyklar.com (propagando DNS)
- **Auth:** ✅ funcionando
- **Pricing:** reestructurado con valor real
- **Producto:** LISTO para testers reales

**Próximo paso:**
1. Esperar propagación DNS de soyklar.com
2. Mandar app a 3-5 testers (novia + colegas + alguien que quiera migrar)
3. Preguntarles: "¿Pagarías €10/mes?"
4. Si sí → implementar Stripe en la próxima sesión

---

### Sesión 8 (2026-07-06 ~20:00 - ~21:30)
**Objetivo:** Revisión QA completa de la app con feedback real del CEO — corregir bugs, mejorar UX, enriquecer contenido

**50. Fix botón cerrar MotivationCard**
- La X era demasiado pequeña para tocar en móvil (text-xs)
- Ahora: w-7 h-7, rounded-full, con hover visible, área táctil de 28×28px

**51. Dark mode → pendiente post-lanzamiento**
- Agregado como ítem #15 en TAREAS_CEO
- Razón: paleta diseñada para modo claro, no bloqueante para lanzar

**52. Links contextuales en roadmap (paso 2)**
- "🔍 Buscar mi universidad en Anabin →" dentro del paso 2 expandido
- "📄 Validar mi diploma con IA →" — el usuario los encuentra donde los necesita

**53. Tip de cuándo marcar paso 3 (certificado idioma)**
- Nuevo tip: "Marca este paso cuando ya tengas tu examen aprobado o agendado. Avanza con los otros mientras te preparas."

**54. Sub-checklist en paso 4 (Reunir documentos)**
- 7 documentos listados como sub-items con badge ⚠️ para los críticos
- Link a checklist completa al final

**55. Guía de citas por país (paso 5)**
- Colombia: digital.diplo.de paso a paso + warning submit obligatorio
- México: en transición entre portales
- Perú: mismo sistema digital
- UI con `<details>` colapsable por país
- Link a página /citas

**56. Guía de cuenta bloqueada por país (paso 6)**
- 6 países con pasos exactos para transferir el dinero
- Colombia: presencial en banco, registrar beneficiario, SWIFT
- México: online (BBVA, Banorte)
- Argentina: cepo cambiario, alternativas (Wise, crypto)
- Providers (Expatrio, Fintiba) con links y fees
- Warnings y tips específicos por país

**57. Seguro médico — sin recomendaciones de marca**
- Eliminadas marcas específicas (DR-Walter, MAWISTA, Care Concept)
- Solo requisitos objetivos: €30.000 cobertura, cubre Alemania, fecha correcta
- Reservado para futuro partnership

**58. Dependencias en roadmap — pasos bloqueados**
- Paso 8 no se puede marcar sin completar pasos 4, 6, 7
- Visual: candado 🔒, texto "⏳ Requiere pasos X, Y", opacity reducida
- Aplica a todos los pasos con depends_on

**59. Mensaje de completado mejorado (100% roadmap)**
- Antes: solo "Checklist completa."
- Ahora: 5 cards con acciones (finance, empleo, checklist, FAQ, calculadora)
- El usuario nunca se queda sin actividad

**60. Timeline "Ver mi plan" — arreglado**
- Bug: llamaba a /api/timeline/ que no existía (backend Python desactivado)
- Fix: creada API route serverless con lógica completa
- 8 hitos calculados relativo a la fecha de cita
- Fases automáticas, alertas, próxima acción

**61. Format examples en checklist (foto, formulario, título)**
- "¿Cómo verifico que está correcto?" ahora muestra:
  - ✅ Así SÍ (formato correcto)
  - ❌ Así NO (errores comunes)
  - 📍 Dónde obtenerlo (con precios por país)
- Implementado para los 3 docs más confusos: foto biométrica, formulario, título apostillado

**62. Traducciones y apostillas — guía por país**
- Qué es un "traductor jurado" explicado claramente
- Dónde encontrar uno en cada país (entidad + nombre exacto)
- Costos en moneda local por país
- Orden correcto: primero apostilla, LUEGO traducción

**63. Palabras alemanas explicadas**
- Wohnungsgeberbestätigung (= confirmación del arrendador)
- Bürgeramt (= oficina ciudadana)
- Anmeldung (= registro de domicilio obligatorio)
- Patrón: término alemán + (= explicación en español)

**64. Reserva de emergencia — Wise/Revolut explicados**
- Qué son (apps financieras con tarjeta)
- Cómo funcionan (se abren en 10 min desde LATAM)
- Por qué NO usar tarjeta bancaria local (comisiones 3-8%)
- Cuánto efectivo llevar (€300-500)

**65. Búsqueda por siglas en Anabin**
- Campo `aliases` agregado a las 93 universidades de 6 países
- CO: UNAL, UPB, UIS, EAFIT, UdeA, Uniandes...
- MX: UNAM, ITESM/Tec, IPN, UANL, UAM...
- PE: PUCP, UNMSM, UNI, UPC...
- CL: PUC, USACH, UTFSM, UDP...
- AR: UBA, ITBA, UNC, UNLP...
- BR: USP, UNICAMP, UFRJ, FGV...
- Búsqueda matchea contra nombre + city + aliases
- Sorting: exact alias match primero
- Placeholder actualizado: "Nombre o siglas (ej: UPB, UNAM, UBA)"

**66. Google OAuth ocultado (error 400 resuelto)**
- Error: "Unsupported provider: provider is not enabled"
- Fix: botón "Continuar con Google" solo aparece si NEXT_PUBLIC_GOOGLE_OAUTH_ENABLED=true
- Login por email funciona normal

**67. Open Graph image + meta tags (previews WhatsApp)**
- Creada opengraph-image.tsx (Next.js dynamic OG image generation)
- Imagen: azul profundo + naranja + branding Klar
- metadataBase → soyklar.com
- sitemap + robots.txt actualizados a soyklar.com

**68. Palabra "migra" eliminada de toda la app**
- Connotación negativa en LATAM (policía migratoria)
- Reemplazada por "Tu camino a Alemania" en landing, OG, Twitter
- Regla agregada al steering visual: NUNCA usar "migra"

**69. Guía de llegada por nacionalidad (paso 12)**
- 5 trámites universales con deadlines y qué desbloquean
- 6 guías por nacionalidad con:
  - Notas específicas (ej: Argentina → doble ciudadanía cambia todo)
  - Convenios de seguridad social (Chile ✅, Brasil ✅, Colombia ❌)
  - Implicaciones fiscales
- UI con details colapsables

**70. Gastos mensuales detallados en calculadora**
- 9 conceptos: alquiler, servicios, comida, transporte, seguro, celular, ocio, productos, Rundfunkbeitrag
- Dinámico por ciudad seleccionada
- Total con conversión a moneda local
- Insight: "la cuenta bloqueada cubre/no cubre tus gastos"

**71. Calculadora de salario neto + capacidad de ahorro**
- Campo opcional: salario bruto anual esperado
- Desglose completo: impuesto renta, seguro médico, pensión, desempleo, cuidados, Soli
- Tasas progresivas reales (Steuerklasse I, 2026)
- Resultado: salario neto mensual estimado
- Capacidad de ahorro = neto - gastos mensuales
- Proyección anual de ahorro en EUR + moneda local
- Disclaimer: estimación simplificada, referencia a brutto-netto-rechner.info

**Estado al cierre sesión 8:**
- **16 páginas en producción** (mejoradas significativamente)
- **Roadmap:** guías por país en pasos 5, 6, 12 + dependencias + sub-checklists
- **Calculadora:** gastos mensuales + salario neto + ahorro (herramienta única en español)
- **Anabin:** búsqueda por siglas (93 unis, 6 países)
- **Checklist:** format examples con "Así SÍ / Así NO"
- **Timeline:** funcionando (bug fix API route)
- **OG Image:** previews profesionales en WhatsApp
- **DNS soyklar.com:** pendiente (no propaga aún)
- **Cambios pendientes de push a GitHub**

**Próximo paso:**
1. Push a main → auto-deploy en Vercel
2. Resolver DNS soyklar.com (verificar Porkbun + Vercel domains)
3. Compartir con testers

---

### Sesión 8 — Parte 2 (2026-07-06 ~21:30 - ~22:30)
**Objetivo:** Fixes de QA adicionales reportados por CEO + novia

**72. Validar diploma sin foto (búsqueda por nombre/siglas)**
- Nueva Ruta B en `/validar-diploma`: campo de texto para buscar universidad sin necesitar foto
- Default: búsqueda por nombre (más accesible)
- Resultado con explicación clara: H+ = reconocida (+4 pts), H+/- = parcial, H- = no universitaria
- Si no encuentra: explica que no significa inválido + link a Anabin oficial

**73. ZAB explicada en toda la app**
- "ZAB (= Oficina Central de Educación Extranjera — el organismo alemán que evalúa títulos no universitarios)"

**74. KMK explicada en toda la app**
- "KMK (= Conferencia de Ministros de Educación de Alemania)"
- Actualizado en: roadmap, FAQ, validar-diploma, timeline API

**75. The Dots (link muerto) → Behance Jobs**
- the-dots.com/jobs ya no existe (solo app móvil)
- Reemplazado por behance.net/joblist filtrado Alemania

**76. Footer navegación en checklist**
- Antes: página terminaba vacía después del último documento
- Ahora: 4 cards de navegación (Hoja de ruta, Cuenta regresiva, Plan financiero, Validar título) + botón "↑ Volver arriba"

**77. "Dinero prestado" → texto mejorado**
- "Si dinero es prestado, calcula intereses..." → "Si financias este monto (crédito o apoyo familiar), ten en cuenta que estará congelado hasta tu llegada a Alemania"
- Sin asumir ni juzgar la fuente del dinero

**78. Ocio y restaurantes: €100 → €150 (feedback novia)**
- €100 no era realista para vida social normal en Alemania
- Ahora €150 con nota: "Si sales seguido, sube a €200-300. Si eres austero: €50-80"

**79. Notas realistas en TODOS los gastos mensuales**
- Cada concepto ahora tiene rango (mínimo austero → promedio → si te gusta vivir bien)
- Explicaciones prácticas: Warmmiete vs Kaltmiete, Aldi vs Rewe, bicicleta vs Deutschlandticket

**80. Consejos según holgura del presupuesto**
- Calcula ratio ingreso/gastos automáticamente
- ✅ Holgado (>1.5x): "Puedes vivir solo, ahorrar, invertir"
- 👍 Ajustado (1.1-1.5x): "WG, cocina en casa, eventos gratis"
- ⚠️ Muy ajustado (<1.1x): "Solo Aldi/Lidl, bicicleta, minijobs, ciudades más baratas"

**81. Links de fuentes dinámicos por país en calculadora**
- Apostillas: link correcto según país (Cancillería CO, SRE MX, Cartório BR, etc.)
- Embajada: link a la embajada alemana del país del usuario
- "Otro país": inputs manuales para vuelo y tasa de cambio

**Estado al cierre sesión 8 completa:**
- **8 commits** pusheados a main en esta sesión
- **Vercel auto-deploy** activo — todos los cambios live en ~2 min
- **App significativamente mejorada** en contenido, UX, y funcionalidad
- **Feedback real incorporado** (CEO + novia = primeros testers)
- **DNS soyklar.com:** aún pendiente de resolver

**Commits de esta sesión:**
1. `37df26d` — feat: sesion 8 - QA completa (cambio principal)
2. `4c65498` — feat: validar-diploma con busqueda por nombre/siglas
3. `c4b24e7` — fix: explicar que es ZAB
4. `17f8bf1` — fix: explicar que es KMK
5. `b9d6cd0` — fix: The Dots → Behance Jobs
6. `e521eea` — fix: texto dinero prestado + footer checklist
7. `d9d6af9` — fix: KMK en timeline API
8. `35eff71` — fix: ocio €100 → €150
9. `1ebae0a` — feat: notas realistas + consejos según holgura

---

### Sesión 8 — Parte 3 (2026-07-06 ~23:00 - ~23:45)
**Objetivo:** Expandir calculadora a suite financiera completa + tasas en tiempo real

**82. Calculadora expandida — 4 nuevas herramientas**
- `/calculadora/comparar` — Comparar 2 ciudades side by side (salarios, gastos, ahorro, clima, comunidad latina, tiempos trámites, inglés)
- `/calculadora/meta-ahorro` — "Quiero ahorrar €X en Y meses" → calcula bruto necesario + gráfica de progreso mes a mes
- `/calculadora/remesas` — Neto - gastos - ahorro = cuánto recibe tu familia. Comisiones, tips, proyección anual
- `/calculadora/escenarios` — Hasta 4 escenarios personalizables (nombre, salario, ciudad). Tabla comparativa + ganador automático

**83. Comparar ciudades — factores extra**
- 🌡️ Clima
- 🇨🇴 Tamaño de comunidad latina
- 🗣️ Si puedes vivir con inglés
- 📋 Tiempo espera Anmeldung
- 🏛️ Tiempo espera Ausländerbehörde

**84. Escenarios — persistencia localStorage**
- Los escenarios se guardan y no se pierden al cerrar el browser

**85. Meta de ahorro — gráfica visual**
- Barras de progreso mes a mes hasta alcanzar la meta
- Verde cuando llega al 100%

**86. Tasas de cambio en tiempo real**
- API Route `/api/exchange-rates` → consulta Frankfurter API (datos Banco Central Europeo)
- Gratis, sin API key, sin límites prácticos
- Cache 1 hora en servidor + sessionStorage en browser
- Fallback a tasas hardcodeadas si API falla
- Hook `useExchangeRates()` reutilizable
- Componente `<Price>` actualizado con ⚡ cuando es tasa live

**87. Leyendas de íconos**
- `/anabin` + `/validar-diploma` → leyenda H+/H+/-/H- con explicación completa
- `/roadmap` → leyenda colapsable de ✓, ○, 🔒, ⚠️, ✗, •
- Componente reutilizable `<AnabinLegend>`

**88. Perfil de presupuesto (austero/moderado/cómodo)**
- 3 perfiles con multiplicadores que ajustan todos los gastos automáticamente
- Austero: WG barato, solo cocinar, bici (×0.7-0.8)
- Moderado: equilibrado, valores base (×1.0)
- Cómodo: apartamento solo, restaurantes, actividades (×1.4-2.0)
- Se guarda en localStorage
- El usuario puede seguir editando individualmente después del perfil

**Estado acumulado sesión 8 (3 partes):**
- **~15 commits** a main
- **5 nuevas páginas** (comparar, meta-ahorro, remesas, escenarios, exchange-rates API)
- **3 nuevos componentes** (Price, AnabinLegend, exchange-rates hook)
- **Calculadora es ahora una suite financiera completa** — única en español para latinos en Alemania
- **Todo live en Vercel** → klar-app-tawny.vercel.app

---

### Prompt CEO (2026-07-06 ~23:50):
> "Ahora dime cómo crecimos con estos cambios con respecto a los servicios que teníamos desde el comienzo del proyecto a ahora y cómo podemos catalogarnos (qué tipo de app). Hazlo un reporte bonito, con los logos que utilizas en Kiro, incluye el plan de la app a 5 años y si debemos subir los precios establecidos en la app."

---

### Sesión 8 — Cierre (2026-07-07 ~00:00 - ~00:30)

**89. Google Search Console — verificación**
- Archivo `google0abd5e06e2b340c5.html` creado en `/public`
- Pendiente: CEO debe dar VERIFY en la consola y agregar sitemap.xml

**90. SEO implementado**
- Sitemap expandido: 18 URLs (antes 10)
- JSON-LD Structured Data (WebApplication, FinanceApplication)
- Metadata por página con keywords de cola larga (6 páginas principales)
- Keywords objetivo: "Chancenkarte requisitos", "costo de vida Alemania", "Anabin Colombia", etc.

**91. Foto de paisaje alemán en landing (solicitud UX — novia)**
- Foto de Unsplash (gratis, uso comercial sin atribución)
- Pueblo alemán junto a río con casas tradicionales
- Overlay blanco semi-transparente para legibilidad
- Transmite: paz, naturaleza, nuevo comienzo
- Fuente: unsplash.com (foto ID: 1467269204594-9661b134dd2b)

**Total commits sesión 8 (todas las partes): ~20 commits**

**Estado final sesión 8:**
- 🟢 Producto: 95% (falta Stripe + Google OAuth)
- 🟢 Contenido: 85%
- 🟢 Diseño/UX: 85% (foto en landing, leyendas, footer nav)
- 🔴 DNS: sin resolver
- 🔴 Distribución: 5% (nadie ha visto la app aún)
- 🔴 Monetización: 0%
- 🟡 SEO: 40% (código listo, falta verificar GSC + esperar indexación)

**Próximos pasos inmediatos (CEO):**
1. Dar VERIFY en Google Search Console + agregar sitemap
2. Resolver DNS soyklar.com (5 min en Porkbun + Vercel)
3. Mandar app a 3-5 testers esta semana
4. Preguntar: "¿Pagarías €19.99/mes por esto?"

---

### Sesión 9 (2026-07-07 ~01:00 - ~02:30)
**Objetivo:** Implementar Stripe + monetización

**92. Stripe implementado y funcionando**
- Cuenta Stripe creada (sandbox, US)
- API route `/api/checkout` — crea sesiones de Stripe Checkout
- Plan Explorador: €19.99/mes (suscripción)
- Plan Pro: €49.99 único (pago de por vida)
- Botones en `/pricing` conectados a Stripe
- Banner de éxito/cancelación post-pago
- Variables en Vercel: STRIPE_SECRET_KEY + NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
- Checkout TEST funcional (probado con éxito)

**Bug resuelto:**
- apiVersion de Stripe desactualizada (TypeScript la rechazaba) → actualizada a '2026-06-24.dahlia'
- Secret key equivocada en Vercel (era sk_live de otra cuenta) → corregida a sk_test del sandbox Klar

**Estado monetización: ✅ FUNCIONAL (modo test)**
- Para cobrar de verdad: cambiar keys test → live + completar verificación en Stripe

**Progreso general del proyecto actualizado:**
- 🟢 Producto: 97% ✅
- 🟢 Monetización: 80% (funcional en test, falta live)
- 🟡 DNS: pendiente
- 🟡 SEO: 40% (código listo, GSC pendiente verificar)
- 🔴 Distribución: 5%

---

### Sesión 10 (2026-07-07 ~10:00 - ~11:00)
**Objetivo:** Resolver DNS soyklar.com + actualizar OG image con colores de marca

**93. DNS soyklar.com — RESUELTO ✅**
- Problema: nameservers apuntaban a Vercel pero Porkbun tenía registros de parking (uixie.porkbun.com)
- Solución:
  1. Recuperar nameservers de Porkbun (click "Yes, update my domain")
  2. Borrar todos los registros de parking (7 registros basura)
  3. Crear A record: `soyklar.com` → `76.76.21.21`
  4. Crear CNAME: `www.soyklar.com` → `cname.vercel-dns.com`
  5. En Vercel: dominios ya estaban configurados, SSL generó automáticamente
  6. DNS local del ISP colombiano no propagaba → cambiar DNS de Windows a Google (8.8.8.8 / 8.8.4.4)
- **Resultado:** https://www.soyklar.com carga correctamente ✅

**94. Imagen OG actualizada con colores de marca**
- Problema: `opengraph-image.tsx` y `twitter-image.tsx` usaban paleta vieja (#1B2B5E, #F27127)
- Solución: actualizar a colores reales de Klar:
  - Fondo: gradiente navy `#1A2744 → #2D4A7C`
  - Logo K: naranja `#E85D20`
  - Subtítulo: verde menta `#B8E4D8`
  - Dot + dominio: `#5BBFA0` + `#E6F7F2`
  - Barra superior decorativa menta→naranja
- `layout.tsx`: agregadas propiedades `images` en openGraph y twitter metadata

**95. Steering rule: links siempre**
- Creado `.kiro/steering/12-communication-rules.md`
- Regla: siempre incluir URL completa cuando se le diga al CEO que vaya a un sitio

**Commit:** `6c2eca8` — fix: OG image con colores de marca (navy/menta/naranja) + DNS soyklar.com resuelto
**Push:** main → origin/main ✅ (Vercel auto-deploy)

**Estado actualizado:**
- 🟢 Producto: 97% ✅
- 🟢 Monetización: 80% (Stripe test funcional)
- 🟢 DNS: ✅ RESUELTO — https://www.soyklar.com live
- 🟡 SEO: 40% (código listo, GSC pendiente verificar)
- 🔴 Distribución: 5%

---

### Sesión 10 — Parte 2: QA con Tester Real (2026-07-07 ~10:30 - ~13:00)
**Tester:** "Nene" (novia del CEO — rol UX/QA)
**Método:** Envío de hallazgos por WhatsApp en tiempo real con screenshots + comentarios

**Esta fue la sesión de QA más productiva del proyecto. 21 fixes/features implementados en una sola sesión basándose en feedback real de una usuaria no-técnica.**

**96. Botón "Buscar" disabled arreglado**
- Problema: el botón se veía "salmón descolorido" con `opacity-50` cuando disabled
- Solución: disabled ahora usa `bg-klar-sand text-klar-gray-text` (gris claro, claramente inactivo)
- Páginas: `/anabin` + `/validar-diploma`

**97. Compresión de imagen para validador IA**
- Problema: fotos de iPhone daban error 413 (archivo muy grande para Vercel, límite 4.5MB)
- Solución: `fileToBase64()` ahora redimensiona a max 1200px + JPEG 80% antes de enviar
- Resultado: fotos de 8MB quedan en ~300KB — IA lee sin problemas

**98. Leyenda de estados duplicada removida**
- Problema: `/anabin` mostraba la leyenda H+/H+/-/H- dos veces (componente + hardcoded)
- Solución: eliminada la sección hardcodeada, solo queda `<AnabinLegend>` component

**99. Roadmap auto-scroll al paso actual**
- Problema: al volver al roadmap siempre quedaba arriba, no donde el usuario estaba
- Solución: `useEffect` + refs que hacen scroll suave al primer paso no completado al cargar

**100. Disclaimer legal en /citas — genérico todos los países**
- Problema: sección de alertas de citas podía atraer "gestores" ilegales
- Solución: disclaimer rojo prominente: comprar/vender citas es ilegal + Klar no intermedia
- Aplicable a todas las embajadas (no solo Colombia)

**101. "Publicar reporte" muestra error + pide login**
- Problema: botón no hacía nada visible cuando fallaba (Supabase RLS o tabla no existe)
- Solución: mensaje de error visible + prompt de login si no está autenticado

**102. Disclaimer no-afiliación en links Expatrio/Fintiba**
- Problema: links a proveedores externos podían implicar partnership
- Solución: texto 10px: "Klar no tiene afiliación comercial con estos proveedores"

**103. Badges de credibilidad — fuentes oficiales**
- Problema: tester sugirió reforzar confianza con mención de fuentes oficiales
- Solución: badges en verde menta "✓ Información basada en fuentes oficiales del gobierno alemán"
- Páginas: `/roadmap` + `/finance`

**104. Roadmap — lógica de dependencias arreglada**
- Problema: se podían marcar pasos sin tener dependencias completas (ej: paso 8 sin paso 4)
- Solución: `isBlocked` ya no se anula por `isCompleted`. Pasos completados "ilegalmente" se muestran en amarillo con warning
- Se puede desmarcar un paso completado pero bloqueado

**105. Checklist accordion**
- Problema: múltiples verificaciones "¿Cómo verifico que está correcto?" abiertas a la vez
- Solución: estado de expandido movido al padre (solo una verificación abierta a la vez)

**106. Barra de progreso sticky en checklist**
- Problema: al scrollear, el usuario perdía de vista cuántos documentos llevaba
- Solución: barra de progreso `sticky top-16` — siempre visible debajo del navbar

**107. Componente ExploreMore — páginas no huérfanas**
- Problema: varias páginas terminaban solo con el footer copyright (sin navegación)
- Solución: componente reutilizable `ExploreMore` con 4 sugerencias de herramientas Klar
- Agregado a: `/faq`, `/finance`, `/timeline`, `/citas`, `/anabin`, `/roadmap`

**108. Guía de rechazo de visa + disclaimer global**
- Problema: "¿Qué pasa si niegan la visa?" — no había guía ni protección legal
- Solución paso 10: sección "¿Y si me rechazan?" con 4 opciones concretas + mensaje empático
- Solución global: disclaimer en footer de TODAS las páginas: "No garantiza aprobación de visas"

**109. Términos alemanes explicados**
- Problema: Sperrkonto, Bürgeramt, Finanzamt, Meldebescheinigung sin traducción
- Solución: patrón consistente `Término (= explicación en español)` en todo el JSON

**110. Nacionalidad — solo mostrar país seleccionado**
- Problema: sección "Según tu nacionalidad" mostraba TODOS los países expandibles a la vez
- Solución: dropdown "Selecciona tu nacionalidad" → solo muestra info del país elegido

**111. FAQ expandido de 24 a 40 preguntas**
- Nuevas preguntas básicas: ¿Qué es Chancenkarte?, ¿Puedo sin título?, ¿Es caro?
- Nuevas prácticas: apostilla, traducción jurada, portal digital vs citas
- Nuevas avanzadas: primer día, cuenta bancaria, trabajo remoto, seguridad

**112. FAQ mejorado — UX completa**
- ⭐ Preguntas destacadas (top 5 más preguntadas como cards)
- 🎯 Filtro por etapa: "Apenas empiezo" / "Preparando docs" / "Esperando" / "Ya llegué"
- Sugerencias de búsqueda (chips clickeables con temas populares)
- "¿No encontraste lo que buscas?" con links a otras secciones

**113. Avatar + dropdown de usuario en navbar**
- Problema: "Salir" era un texto plano sin opciones
- Solución: círculo naranja con inicial + dropdown con: nombre, email, Mi Proceso, Mi Plan, Cerrar sesión

**114. PageHero visual con fotos temáticas**
- Problema: headers de páginas se veían planos y genéricos
- Solución: componente `PageHero` con fotos de Unsplash (gratis) como fondo sutil
- Overlay blanco gradiente para legibilidad
- 10 fotos temáticas: pasaportes, caminos, oficinas, universidades, etc.
- Implementado en: `/roadmap`, `/faq`, `/finance`

**Commits de la sesión:**
```
6c2eca8  fix: OG image con colores de marca
c75a457  docs: sesion 10 - DNS resuelto
b110fad  fix: boton Buscar disabled
4e729f2  fix: comprimir imagen antes de enviar a IA
8bd0fcd  fix: remover leyenda duplicada
09d9d09  feat: roadmap auto-scroll al paso actual
81a6aa3  feat: disclaimer legal en /citas
a1f51dc  fix: disclaimer generico todos los paises
c8bebdd  fix: publicar reporte muestra error + login
bfb1ebd  legal: disclaimer no-afiliacion Expatrio/Fintiba
6c421cf  feat: badges credibilidad fuentes oficiales
04c7c7e  fix: roadmap dependencias + warning visual
2c0e460  fix: checklist accordion
a15ae0c  feat: barra progreso sticky
a59fe0e  feat: ExploreMore en paginas huerfanas
e8d738c  feat: guia rechazo visa + disclaimer global
9217061  fix: terminos alemanes explicados
9933a89  fix: nacionalidad solo pais seleccionado
240590e  fix: ExploreMore siempre visible
ace556e  feat: FAQ 24→40 preguntas
239c5d3  feat: FAQ mejorado - etapas, destacadas, sugerencias
ac56b7d  feat: avatar + dropdown navbar
583798e  feat: PageHero visual con fotos Alemania
```

**Estado al cierre sesión 10:**
- 🟢 Producto: 99% ✅ (solo falta Stripe live + Google OAuth)
- 🟢 Monetización: 80% (Stripe test funcional)
- 🟢 DNS: ✅ live
- 🟢 UX: significativamente mejorada (21 fixes de una tester real)
- 🟡 SEO: 40%
- 🔴 Distribución: 5% — **SIGUIENTE PRIORIDAD**

**Aprendizajes de la sesión:**
1. Una tester real encuentra 10x más problemas que el desarrollador
2. Los "detalles" (botones disabled, páginas huérfanas, scroll position) son lo que separa un MVP de un producto profesional
3. El feedback en tiempo real por WhatsApp es extremadamente efectivo
4. Implementar fixes inmediatamente mientras la tester prueba mantiene el momentum
5. La novia como tester UX fue la mejor decisión — ojo no-técnico + honestidad brutal

---

### Sesión 10 — Parte 3: Distribución + Fixes Finales (2026-07-07 ~13:00 - ~15:00)

**115. Botón Buscar disabled — fix final (gris neutro)**
- `bg-klar-sand` (verde menta) se veía como botón activo → cambiado a `bg-gray-200 text-gray-400`
- Ahora claramente "apagado" en ambas páginas (anabin + validar-diploma)

**116. Stripe dynamic import — fix build de Vercel**
- Los últimos 5 deploys fallaban porque `new Stripe('')` crasheaba en build time
- Solución: `await import('stripe')` dinámico + `getStripe()` async
- El build ya no necesita STRIPE_SECRET_KEY para compilar — solo en runtime

**117. Visa selector — opciones más atractivas**
- Antes: rectángulos planos con solo texto
- Ahora: círculos con letras A/B/C/D + hover naranja + bordes más visibles + font-medium
- Estilo quiz/test profesional

**118. Landing — espacio en blanco reducido**
- `py-16` → `py-8` entre secciones (Social Proof → Features)
- Más compacto, menos scroll

**119. Badges de fuentes verificadas en calculadora**
- Calculadora principal: "Fuentes: Auswärtiges Amt, Numbeo, Glassdoor, Frankfurter API/BCE"
- Comparar ciudades: "Fuentes: Numbeo, Glassdoor/StepStone, Destatis, Bundesagentur für Arbeit"

**120. Alerta hitos → tareas (lenguaje claro + link)**
- "Tienes 3 hitos vencidos" → "Tienes 3 tareas atrasadas: [nombres]. Revisa tu hoja de ruta"
- Link "→ Ir a mi hoja de ruta" debajo de cada alerta warning

**DISTRIBUCIÓN — Primer día real:**
- ✅ Mensaje enviado a compañera de curso de alemán (20 años, trabaja, quiere migrar)
- ✅ Mensaje enviado a Oz (colega ABAP) para que su hija pruebe
- ✅ **Primer referenciado orgánico** — alguien compartió en grupo "LFRM 2003 - Seniors Club de Hombres" con mensaje "para quien quiera saber si aplica a camello en alemania"
- ✅ Imagen OG funciona perfectamente en WhatsApp
- ✅ Primera pregunta de mercado recibida: "¿aplica para grupo familiar?" (Camilo Aguirre) → demanda confirmada

**Feature request validado por el mercado (día 1):**
- **Plan Familiar / Reagrupación** — guiar al usuario principal + dependientes (pareja, hijos)
- Modelo: Plan Familiar €39.99/mes (vs individual €24.99)
- Prioridad: Fase 2 (después de validar con 50+ usuarios individuales)

**Estado builds en Vercel:**
- 5 deploys en Error (Stripe build crash) → Fix con dynamic import pusheado
- Último deploy exitoso: `7a136fc` — versión live actual
- Pendiente confirmar que el fix de dynamic import pasa el build

**Total commits sesión 10 (todas las partes): ~28 commits**
